
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonSegment,
  IonSegmentButton,
  IonLabel,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonButton,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonItem,
  useIonToast,
  IonIcon,
  useIonViewWillEnter,
} from '@ionic/react';

import { useState } from 'react';
import { heartOutline, heart } from 'ionicons/icons';
import { getWishlist, saveWishlist } from '../utils/wishlistStorage';
import { getDonations, saveDonations } from '../utils/donationStorage';
import './ShopDonate.css';

const ShopDonate = () => {
  const [view, setView] = useState('shopping');
  const [presentToast] = useIonToast();

  const [donation, setDonation] = useState({
    name: '',
    category: '',
    condition: '',
    description: '',
    image: '',
  });

  const [donations, setDonations] = useState(getDonations);
  const [wishlist, setWishlist] = useState(getWishlist);

useIonViewWillEnter(() => {
  setWishlist(getWishlist());
});

  const categories = [
    {
      id: 1,
      name: "Men's Shirts",
      url: "https://eur.shein.com/pdsearch/Shirts%20For%20Men/?ici=s1`SuggestionSearch`Shirts%20For%20Men`_fb`d0`PageSearchResult&pre_search_content=Dress&s_t_id=ff563ad97d9718f4&search_source=2&search_type=all&source=association&src_identifier=st%3D4%60sc%3DShirts%20For%20Men%60sr%3D0%60ps%3D2&src_identifier_pre_search=%22on%3DCATEGORY_RECOMMEND_COMPONENT%60cn%3DCATEGORY_RECOMMEND_COMPONENT_1%60hz%3D-%60jc%3Dreal_2026%60ps%3D2_1_4%22&src_module=search&src_tab_page_id=page_search1796755512016",
    },
    {
      id: 2,
      name: "Women's Shirts",
      url: "https://eur.shein.com/pdsearch/Shirts%20For%20Woman/?ici=s1`SuggestionSearch`Shirts%20For%20Woman`_fb`d0`PageSearchResult&pre_search_content=Shirts%20For%20Men&s_t_id=ff3312183a8e547a&search_source=2&search_type=all&source=association&src_identifier=st%3D4%60sc%3DShirts%20For%20Woman%60sr%3D0%60ps%3D1&src_identifier_pre_search=%22on%3DCATEGORY_RECOMMEND_COMPONENT%60cn%3DCATEGORY_RECOMMEND_COMPONENT_1%60hz%3D-%60jc%3Dreal_2026%60ps%3D2_1_4%22&src_module=search&src_tab_page_id=page_search1796755522748",
    },
    {
      id: 3,
      name: "Women's Pants",
      url: "https://www.debenhams.ie/search?text=pants",
    },
    {
      id: 4,
      name: "Men's Trousers",
      url: "https://eur.shein.com/pdsearch/Trousers%20Men/?ici=s1%60SuggestionSearch%60Trousers%20Men%60_fb%60d0%60PageOthers&s_t_id=ff389520a77b10b5&search_source=2&search_type=all&source=insideFilter&src_identifier=st%3D4%60sc%3DTrousers%20Men%60sr%3D0%60ps%3D3&src_identifier_pre_search=%22%22&src_module=search&src_tab_page_id=page_home1796755869020&child_cat_id=2026&sourceStatus=1&page=1&force_suggest=1",
    },
    {
      id: 5,
      name: "Men's Jackets",
      url: "https://eur.shein.com/pdsearch/Jacket%20For%20Men/?ici=s1`SuggestionSearch`Jacket%20For%20Men`_fb`d0`PageSearchResult&pre_search_content=Trousers%20Men&s_t_id=ff0a437ab6d1131d&search_source=2&search_type=all&source=association&src_identifier=st%3D4%60sc%3DJacket%20For%20Men%60sr%3D0%60ps%3D3&src_identifier_pre_search=%22%22&src_module=search&src_tab_page_id=page_search1796755934464",
    },
    {
      id: 6,
      name: "Women's Jackets",
      url: "https://eur.shein.com/pdsearch/Jacket%20For%20Woman/?ici=s1`SuggestionSearch`Jacket%20For%20Woman`_fb`d0`PageSearchResult&pre_search_content=Jacket%20For%20Men&s_t_id=ff6e89800c70480b&search_source=2&search_type=all&source=association&src_identifier=st%3D4%60sc%3DJacket%20For%20Woman%60sr%3D0%60ps%3D3&src_identifier_pre_search=%22%22&src_module=search&src_tab_page_id=page_search1796755995765",
    },
    {
      id: 7,
      name: "Ladies' Items",
      url: "https://www.cocoboutique.ie/?srsltid=AY6E961vYEaDJ1rovO84tbVpJz5VgRiCxiWtVJRDeHwxgdiXd2eXSL2l",
    },
    {
      id: 8,
      name: "Dresses",
      url: "https://www.debenhams.ie/categories/womens-dresses?hproundels6_dresses",
    },
  ];

  const openShopping = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };
  const toggleWishlist = (category) => {
  const alreadySaved = wishlist.some(
    (item) => item.id === category.id
  );

  const updatedWishlist = alreadySaved
    ? wishlist.filter((item) => item.id !== category.id)
    : [...wishlist, category];

  if (!saveWishlist(updatedWishlist)) {
    presentToast({
      message: 'Unable to update your wishlist.',
      duration: 2000,
      color: 'danger',
    });
    return;
  }

  setWishlist(updatedWishlist);

  presentToast({
    message: alreadySaved
      ? 'Removed from My Wishlist.'
      : 'Added to My Wishlist!',
    duration: 2000,
    color: 'success',
  });
};

  const handleChange = (field, value) => {
    setDonation({ ...donation, [field]: value });
  };

  const handleImage = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      const reader = new FileReader();
      reader.onload = () => handleChange('image', reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    if (!donation.name || !donation.category || !donation.condition) {
      presentToast({
        message: 'Please complete the required fields.',
        duration: 2000,
        color: 'warning',
      });
      return;
    }

    const updated = [{ ...donation, id: Date.now() }, ...donations];

    if (!saveDonations(updated)) {
      presentToast({
        message: "Couldn't save the donation. Try a smaller image.",
        duration: 2500,
        color: 'danger',
      });
      return;
    }
    setDonations(updated);

    setDonation({
      name: '',
      category: '',
      condition: '',
      description: '',
      image: '',
    });

    presentToast({
      message: 'Your clothing donation was submitted!',
      duration: 2000,
      color: 'success',
    });
  };

  return (
    <IonPage className="wd-theme">
      <IonHeader className="ion-no-border">
        <IonToolbar className="shop-toolbar">
          <IonTitle>Shop & Donate</IonTitle>
        </IonToolbar>

        <IonToolbar className="shop-segment-toolbar">
          <IonSegment
            className="shop-segment"
            value={view}
            onIonChange={(e) => setView(e.detail.value)}
          >
            <IonSegmentButton value="shopping">
              <IonLabel>Shopping</IonLabel>
            </IonSegmentButton>

            <IonSegmentButton value="donation">
              <IonLabel>Donation</IonLabel>
            </IonSegmentButton>
          </IonSegment>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="shop-content">
        <main className="shop-container">
          {view === 'shopping' ? (
            <div className="shop-grid">
              {categories.map((category) => {
  const isSaved = wishlist.some(
    (item) => item.id === category.id
  );

  return (
    <div
      className="shop-category-wrapper"
      key={category.id}
    >
      <button
        type="button"
        className="shop-category-card"
        onClick={() => openShopping(category.url)}
      >
        <h3>{category.name}</h3>
      </button>

      <button
        type="button"
        className={`wishlist-heart ${isSaved ? 'saved' : ''}`}
        onClick={() => toggleWishlist(category)}
        aria-label={
          isSaved
            ? `Remove ${category.name} from wishlist`
            : `Add ${category.name} to wishlist`
        }
        aria-pressed={isSaved}
      >
        <IonIcon
          icon={isSaved ? heart : heartOutline}
          aria-hidden="true"
        />
      </button>
    </div>
  );
})}
            </div>
          ) : (
            <>
              <h2 className="shop-heading">Donate Your Clothes</h2>

              <section className="donation-form">
                <IonItem lines="none">
                  <IonInput
                    label="Clothing Name"
                    labelPlacement="stacked"
                    placeholder="Enter clothing name"
                    value={donation.name}
                    onIonInput={(e) => handleChange('name', e.detail.value)}
                  />
                </IonItem>

                <IonItem lines="none">
                  <IonSelect
                    label="Category"
                    labelPlacement="stacked"
                    placeholder="Choose category"
                    value={donation.category}
                    onIonChange={(e) => handleChange('category', e.detail.value)}
                  >
                    <IonSelectOption value="Shirts">Shirts</IonSelectOption>
                    <IonSelectOption value="Pants">Pants</IonSelectOption>
                    <IonSelectOption value="Trousers">Trousers</IonSelectOption>
                    <IonSelectOption value="Jackets">Jackets</IonSelectOption>
                    <IonSelectOption value="Dresses">Dresses</IonSelectOption>
                    <IonSelectOption value="Other">Other</IonSelectOption>
                  </IonSelect>
                </IonItem>

                <IonItem lines="none">
                  <IonSelect
                    label="Condition"
                    labelPlacement="stacked"
                    placeholder="Choose condition"
                    value={donation.condition}
                    onIonChange={(e) => handleChange('condition', e.detail.value)}
                  >
                    <IonSelectOption value="New">New</IonSelectOption>
                    <IonSelectOption value="Like New">Like New</IonSelectOption>
                    <IonSelectOption value="Good">Good</IonSelectOption>
                    <IonSelectOption value="Used">Used</IonSelectOption>
                  </IonSelect>
                </IonItem>

                <IonItem lines="none">
                  <IonTextarea
                    label="Description"
                    labelPlacement="stacked"
                    placeholder="Describe your clothing"
                    value={donation.description}
                    onIonInput={(e) => handleChange('description', e.detail.value)}
                    rows={3}
                  />
                </IonItem>

                <div className="donation-image">
                  <label htmlFor="donation-image">Upload Clothing Image</label>
                  <input
                    id="donation-image"
                    type="file"
                    accept="image/*"
                    onChange={handleImage}
                  />

                  {donation.image && (
                    <img src={donation.image} alt="Donation preview" />
                  )}
                </div>

                <IonButton
                  expand="block"
                  className="shop-primary-button"
                  onClick={handleSubmit}
                >
                  Submit Donation
                </IonButton>
              </section>

              {donations.length > 0 && (
                <section className="donation-list">
                  <h2 className="shop-heading">Submitted Donations</h2>

                  {donations.map((item) => (
                    <IonCard className="shop-card" key={item.id}>
                      <IonCardHeader>
                        <IonCardTitle>{item.name}</IonCardTitle>
                      </IonCardHeader>

                      <IonCardContent>
                        <p>Category: {item.category}</p>
                        <p>Condition: {item.condition}</p>
                        <p>{item.description}</p>

                        {item.image && (
                          <img src={item.image} alt={item.name} />
                        )}
                      </IonCardContent>
                    </IonCard>
                  ))}
                </section>
              )}
            </>
          )}
        </main>
      </IonContent>
    </IonPage>
  );
};

export default ShopDonate;
