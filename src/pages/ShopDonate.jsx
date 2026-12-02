import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import './ShopDonate.css';

const ShopDonate = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Shop & Donate</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <h1>Shop & Donate</h1>
        <p>Discover sustainable fashion and donate unwanted clothing.</p>
      </IonContent>
    </IonPage>
  );
};

export default ShopDonate;