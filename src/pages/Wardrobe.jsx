import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import './Wardrobe.css';

const Wardrobe = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Wardrobe</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <h1>My Wardrobe</h1>
        <p>Manage your clothing and plan your outfits.</p>
      </IonContent>
    </IonPage>
  );
};

export default Wardrobe;