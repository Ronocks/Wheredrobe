import {
  IonApp,
  IonIcon,
  IonLabel,
  IonRouterOutlet,
  IonTabBar,
  IonTabButton,
  IonTabs,
  setupIonicReact,
} from '@ionic/react';

import { IonReactRouter } from '@ionic/react-router';
import { homeOutline, shirtOutline, bagHandleOutline, personOutline } from 'ionicons/icons';
import { Navigate, Route } from 'react-router-dom';

import Home from './pages/Home';
import Wardrobe from './pages/Wardrobe';
import ShopDonate from './pages/ShopDonate';
import Account from './pages/Account';

/* Ionic CSS */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const App = () => (
  <IonApp>
    <IonReactRouter>
      <IonTabs>
        <IonRouterOutlet>
          <Route path="/home" element={<Home />} />
          <Route path="/wardrobe" element={<Wardrobe />} />
          <Route path="/shop-donate" element={<ShopDonate />} />
          <Route path="/account" element={<Account />} />
          <Route path="/" element={<Navigate to="/home" replace />} />
        </IonRouterOutlet>

        <IonTabBar slot="bottom">
          <IonTabButton tab="home" href="/home">
            <IonIcon aria-hidden="true" icon={homeOutline} />
            <IonLabel>Home</IonLabel>
          </IonTabButton>

          <IonTabButton tab="wardrobe" href="/wardrobe">
            <IonIcon aria-hidden="true" icon={shirtOutline} />
            <IonLabel>Wardrobe</IonLabel>
          </IonTabButton>

          <IonTabButton tab="shop-donate" href="/shop-donate">
            <IonIcon aria-hidden="true" icon={bagHandleOutline} />
            <IonLabel>Shop & Donate</IonLabel>
          </IonTabButton>

          <IonTabButton tab="account" href="/account">
            <IonIcon aria-hidden="true" icon={personOutline} />
            <IonLabel>Account</IonLabel>
          </IonTabButton>
        </IonTabBar>
      </IonTabs>
    </IonReactRouter>
  </IonApp>
);

export default App;