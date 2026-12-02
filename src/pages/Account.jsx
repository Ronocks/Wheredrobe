import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import './Account.css';

const Account = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Account</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <h1>My Account</h1>
        <p>Manage your profile, preferences and saved outfits.</p>
      </IonContent>
    </IonPage>
  );
};

export default Account;