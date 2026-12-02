import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar } from '@ionic/react';

import './Home.css';

const Home = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>WhereDrobe</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <h1>Welcome to WhereDrobe</h1>
        <p>Your sustainable fashion companion.</p>
      </IonContent>
    </IonPage>
  );
};

export default Home;