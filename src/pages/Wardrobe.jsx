import {
  IonBadge,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonPage,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
  useIonAlert,
  useIonToast,
  useIonViewWillEnter,
} from '@ionic/react';
import { add, heartOutline, shirtOutline } from 'ionicons/icons';
import { useMemo, useState } from 'react';

import AddClothModal from '../components/AddClothModal';
import ClothCard from '../components/ClothCard';
import {
  CLOTH_TYPES,
  getItems,
  getOutfitIds,
  saveItems,
  saveOutfitIds,
} from '../utils/wardrobeStorage';
import {
  getFavouriteFits,
  saveFavouriteFits,
} from '../utils/favouriteFitsStorage';
import '../theme/wardrobeTheme.css';
import './Wardrobe.css';

const OVERLAY_CLASS = 'wd-theme';

/**
 * The wardrobe and outfit planner.
 * The user adds clothes, searches or filters them, and picks items for an outfit.
 */
const Wardrobe = () => {
  const [items, setItems] = useState(getItems);
  const [outfitIds, setOutfitIds] = useState(getOutfitIds);
  const [view, setView] = useState('wardrobe');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [addOpen, setAddOpen] = useState(false);
  const [favouriteFits, setFavouriteFits] = useState(getFavouriteFits);

  const [presentToast] = useIonToast();
  const [presentAlert] = useIonAlert();

  // Pick up changes made elsewhere (e.g. another tab) when the page is shown again.
  useIonViewWillEnter(() => {
  setItems(getItems());
  setOutfitIds(getOutfitIds());
  setFavouriteFits(getFavouriteFits());
});

  const showToast = (message, color = 'dark') =>
    presentToast({ message, duration: 2000, color, position: 'top', cssClass: OVERLAY_CLASS });

  const outfitItems = useMemo(
    () => outfitIds.map((id) => items.find((item) => item.id === id)).filter(Boolean),
    [items, outfitIds],
  );

  const filteredItems = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return items.filter((item) => {
      const matchesType = typeFilter === 'All' || item.type === typeFilter;
      const matchesSearch =
        term === '' ||
        [item.name, item.colourName, item.genre, item.type, item.size].some((field) =>
          String(field).toLowerCase().includes(term),
        );
      return matchesType && matchesSearch;
    });
  }, [items, searchTerm, typeFilter]);

  const isInOutfit = (id) => outfitIds.includes(id);
  const handleSaveFavouriteFit = () => {
  if (outfitItems.length === 0) {
    showToast('Add clothing items to your outfit first.', 'warning');
    return;
  }

  presentAlert({
    cssClass: OVERLAY_CLASS,
    header: 'Save Outfit',
    message: 'Give your outfit a name.',
    inputs: [
      {
        name: 'outfitName',
        type: 'text',
        placeholder: 'e.g. Weekend Casual',
        attributes: {
          maxlength: 60,
        },
      },
    ],
    buttons: [
      {
        text: 'Cancel',
        role: 'cancel',
      },
      {
        text: 'Save',
        handler: (data) => {
          const name = (data.outfitName || '').trim();

          if (!name) {
            showToast('Please enter an outfit name.', 'warning');
            return false;
          }
const currentItemIds = outfitItems
  .map((item) => item.id)
  .sort();

const isDuplicate = getFavouriteFits().some((fit) => {
  const savedItemIds = [...fit.itemIds].sort();

  return (
    JSON.stringify(savedItemIds) ===
    JSON.stringify(currentItemIds)
  );
});

if (isDuplicate) {
  showToast('This outfit is already saved.', 'warning');
  return false;
}
          const newFit = {
            id: crypto.randomUUID(),
            name,
            itemIds: outfitItems.map((item) => item.id),
          };

          const updatedFits = [newFit, ...favouriteFits];

          if (saveFavouriteFits(updatedFits)) {
            setFavouriteFits(updatedFits);
            showToast('Outfit saved to My Favourite Fits!', 'success');
          } else {
            showToast("Couldn't save your outfit.", 'danger');
            return false;
          }
        },
      },
    ],
  });
};

  const updateOutfit = (ids) => {
    setOutfitIds(ids);
    saveOutfitIds(ids);
  };

  const handleSave = (item) => {
    const updated = [item, ...items];
    setAddOpen(false);
    if (saveItems(updated)) {
      setItems(updated);
      showToast(`${item.name} added to your wardrobe.`, 'success');
    } else {
      showToast("Couldn't save the item. Your device storage might be full.", 'danger');
    }
  };

  const toggleOutfit = (item) => {
    const wasInOutfit = isInOutfit(item.id);
    updateOutfit(wasInOutfit ? outfitIds.filter((id) => id !== item.id) : [...outfitIds, item.id]);
    showToast(wasInOutfit ? `${item.name} removed from outfit.` : `${item.name} added to outfit.`);
  };

  const deleteItem = (id) => {
    const updated = items.filter((item) => item.id !== id);
    setItems(updated);
    saveItems(updated);
    updateOutfit(outfitIds.filter((outfitId) => outfitId !== id));
  };

  const confirmDelete = (item) =>
    presentAlert({
      cssClass: OVERLAY_CLASS,
      header: 'Delete item?',
      message: `"${item.name}" will be removed from your wardrobe and outfit plan.`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Delete', role: 'destructive', handler: () => deleteItem(item.id) },
      ],
    });

  const confirmClearOutfit = () =>
    presentAlert({
      cssClass: OVERLAY_CLASS,
      header: 'Clear outfit?',
      message: 'All items will be removed from your outfit plan. They stay in your wardrobe.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Clear', role: 'destructive', handler: () => updateOutfit([]) },
      ],
    });

  const renderWardrobe = () => {
    if (items.length === 0) {
      return (
        <section className="wardrobe-empty">
          <div className="wardrobe-empty-icon">
            <IonIcon icon={shirtOutline} aria-hidden="true" />
          </div>
          <h2>Your wardrobe is empty</h2>
          <p>Add your first clothing item to start planning outfits.</p>
          <button type="button" className="wardrobe-primary-button" onClick={() => setAddOpen(true)}>
            <IonIcon icon={add} aria-hidden="true" />
            Add item
          </button>
        </section>
      );
    }

    return (
      <>
        <div className="wardrobe-filters">
          <IonSearchbar
            className="wardrobe-search"
            value={searchTerm}
            onIonInput={(e) => setSearchTerm(e.detail.value ?? '')}
            placeholder="Search by name, colour or genre"
            aria-label="Search your wardrobe"
            debounce={200}
          />
          <IonItem lines="none" className="wardrobe-type-filter">
            <IonSelect
              label="Type"
              labelPlacement="start"
              interface="popover"
              interfaceOptions={{ cssClass: OVERLAY_CLASS }}
              value={typeFilter}
              onIonChange={(e) => setTypeFilter(e.detail.value ?? 'All')}
            >
              <IonSelectOption value="All">All</IonSelectOption>
              {CLOTH_TYPES.map((type) => (
                <IonSelectOption key={type} value={type}>
                  {type}
                </IonSelectOption>
              ))}
            </IonSelect>
          </IonItem>
        </div>

        <p className="wardrobe-result-count" aria-live="polite">
          Showing {filteredItems.length} of {items.length} items
        </p>

        {filteredItems.length === 0 ? (
          <div className="wardrobe-empty small">
            <p>No items match your search or filter.</p>
          </div>
        ) : (
          <div className="card-grid">
            {filteredItems.map((item) => (
              <ClothCard
                key={item.id}
                item={item}
                inOutfit={isInOutfit(item.id)}
                onToggleOutfit={toggleOutfit}
                onDelete={confirmDelete}
              />
            ))}
          </div>
        )}
      </>
    );
  };

  const renderOutfit = () => {
    if (outfitItems.length === 0) {
      return (
        <section className="wardrobe-empty">
          <div className="wardrobe-empty-icon">
            <IonIcon icon={heartOutline} aria-hidden="true" />
          </div>
          <h2>No outfit planned yet</h2>
          <p>Go to your wardrobe and tap &quot;Add to outfit&quot; on the items you want to wear.</p>
          <button type="button" className="wardrobe-outline-button" onClick={() => setView('wardrobe')}>
            Browse wardrobe
          </button>
        </section>
      );
    }

    return (
      <>
        <div className="outfit-header">
          <h2 className="wardrobe-heading">
            Your outfit ({outfitItems.length} {outfitItems.length === 1 ? 'item' : 'items'})
          </h2>
          <div className="outfit-action-buttons">
  <button
    type="button"
    className="save-outfit-button"
    onClick={handleSaveFavouriteFit}
  >
    <IonIcon icon={heartOutline} aria-hidden="true" />
    Save Outfit
  </button>

  <button
    type="button"
    className="clear-outfit-button"
    onClick={confirmClearOutfit}
  >
    Clear outfit
  </button>
</div>
        </div>
        <div className="card-grid">
          {outfitItems.map((item) => (
            <ClothCard key={item.id} item={item} inOutfit showDelete={false} onToggleOutfit={toggleOutfit} />
          ))}
        </div>
      </>
    );
  };

  return (
    <IonPage className="wd-theme">
      <IonHeader className="ion-no-border">
        <IonToolbar className="wardrobe-toolbar">
          <IonTitle>My Wardrobe</IonTitle>
        </IonToolbar>
        <IonToolbar className="wardrobe-segment-toolbar">
          <IonSegment
            className="wardrobe-segment"
            value={view}
            onIonChange={(e) => setView(e.detail.value === 'outfit' ? 'outfit' : 'wardrobe')}
            aria-label="Choose a view"
          >
            <IonSegmentButton value="wardrobe">
              <IonLabel>Wardrobe ({items.length})</IonLabel>
            </IonSegmentButton>
            <IonSegmentButton value="outfit">
              <IonLabel>
                Outfit plan
                {outfitItems.length > 0 && <IonBadge color="primary">{outfitItems.length}</IonBadge>}
              </IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="wardrobe-content">
        <main className="wardrobe-container">{view === 'wardrobe' ? renderWardrobe() : renderOutfit()}</main>

        {view === 'wardrobe' && items.length > 0 && (
          <IonFab slot="fixed" vertical="bottom" horizontal="end">
            <IonFabButton className="wardrobe-fab" onClick={() => setAddOpen(true)} aria-label="Add a clothing item">
              <IonIcon icon={add} aria-hidden="true" />
            </IonFabButton>
          </IonFab>
        )}

        <AddClothModal isOpen={addOpen} onCancel={() => setAddOpen(false)} onSave={handleSave} />
      </IonContent>
    </IonPage>
  );
};

export default Wardrobe;
