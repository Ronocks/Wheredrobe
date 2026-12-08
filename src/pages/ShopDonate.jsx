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
} from '@ionic/react';

import { useState } from 'react';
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

  const products = [
    { id: 1, name: 'White Shirt', category: 'Shirts', description: 'A simple everyday shirt.' },
    { id: 2, name: 'Blue Jeans', category: 'Trousers', description: 'Comfortable casual jeans.' },
    { id: 3, name: 'Black Jacket', category: 'Jackets', description: 'A stylish jacket for everyday wear.' },
  ];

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

    const updated = [
      { ...donation, id: Date.now() },
      ...donations,
    ];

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
            <>
              <h2 className="shop-heading">Discover Fashion</h2>
              <p className="shop-description">
                Explore clothing ideas and find your next favourite item.
              </p>

              <div className="shop-grid">
                {products.map((product) => (
                  <IonCard className="shop-card" key={product.id}>
                    <IonCardHeader>
                      <IonCardTitle>{product.name}</IonCardTitle>
                    </IonCardHeader>

                    <IonCardContent>
                      <p>{product.category}</p>
                      <p>{product.description}</p>
                    </IonCardContent>
                  </IonCard>
                ))}
              </div>
            </>
          ) : (
            <>
              <h2 className="shop-heading">Donate Your Clothes</h2>
              <p className="shop-description">
                Give your unwanted clothes a second life.
              </p>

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