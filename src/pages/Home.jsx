
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonIcon,
} from '@ionic/react';

import {
  shirtOutline,
  heartOutline,
  giftOutline,
  bagHandleOutline,
} from 'ionicons/icons';

import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';
import { getProfile } from '../utils/profileStorage';
import { getSettings } from '../utils/settingsStorage';
import { getItems, getOutfitIds } from '../utils/wardrobeStorage';
import { getDonations } from '../utils/donationStorage';
import { useIonViewWillEnter } from '@ionic/react';


const quotes = [
  "Great style starts with what you already own.",
  "Your next favourite outfit might already be hanging in your closet!",
  "Old clothes. New combinations. Main character energy!",
  "Give your forgotten clothes a comeback season!",
  "Good taste doesn't come with a price tag.",
  "New look unlocked. No purchase necessary!",
  "Your wardrobe deserves a second date, not a replacement.",
  "Be an outfit creator, not just a clothes collector!",
  "The planet looks good on you!",
  "Someone's forgotten shirt could be someone else's favourite.",
  "Style is imagination, not accumulation."
];

// Clothes = items in the wardrobe; saved fits = items currently in the outfit plan;
// donated = donations submitted on the Shop & Donate page.
const getWardrobeStats = () => {
  const items = getItems();
  const itemIds = new Set(items.map((item) => item.id));
  return {
    clothes: items.length,
    savedFits: getOutfitIds().filter((id) => itemIds.has(id)).length,
    donated: getDonations().length,
  };
};

const Home = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(getProfile);
  const [settings, setSettings] = useState(getSettings);
  const [wardrobeStats, setWardrobeStats] = useState(getWardrobeStats);
  useIonViewWillEnter(() => {
  setProfile(getProfile());
  setSettings(getSettings());
  setWardrobeStats(getWardrobeStats());
});
  const [quoteIndex, setQuoteIndex] = useState(0);
  const touchStart = useRef(0);


useEffect(() => {
  if (!settings.autoRotateQuotes) {
    return;
  }

  const timer = setInterval(() => {
    setQuoteIndex((previous) =>
      (previous + 1) % quotes.length
    );
  }, 5000);

  return () => clearInterval(timer);
}, [quoteIndex, settings.autoRotateQuotes]);


  const handleTouchStart = (event) => {
    touchStart.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    const distance = touchStart.current -
      event.changedTouches[0].clientX;

    if (distance > 50) {
      setQuoteIndex((previous) => (previous + 1) % quotes.length);
    } else if (distance < -50) {
      setQuoteIndex((previous) =>
        (previous - 1 + quotes.length) % quotes.length
      );
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="home-toolbar">
          <IonTitle>WhereDrobe</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="home-content">
        <main className="home-container">

          <section className="home-welcome">
           <h1>Hello, {profile.name || 'Fashion Lover'}!</h1>
            <p>Dress smart...Rethink fashion!!</p>
          </section>

          <section
            className="quote-card"
            aria-label="Fashion inspiration"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >

            <p key={quoteIndex} className="fashion-quote">
              {quotes[quoteIndex]}
            </p>
            <div className="quote-dots">
              {quotes.map((quote, index) => (
                <button
                  key={index}
                  type="button"
                  className={`quote-dot ${
                    index === quoteIndex ? 'active' : ''
                  }`}
                  onClick={() => setQuoteIndex(index)}
                  aria-label={`Show quote ${index + 1}`}
                  aria-pressed={index === quoteIndex}
                />
              ))}
            </div>
          </section>

          <section className="home-statistics">
            <h2>Your wardrobe at a glance</h2>

            <div className="stats-grid">
              <div className="stat-card">
                <IonIcon icon={shirtOutline} aria-hidden="true" />
                <strong>{wardrobeStats.clothes}</strong>
                <span>Clothes</span>
              </div>

              <div className="stat-card">
                <IonIcon icon={heartOutline} aria-hidden="true" />
                <strong>{wardrobeStats.savedFits}</strong>
                <span>Saved fits</span>
              </div>

              <div className="stat-card">
                <IonIcon icon={giftOutline} aria-hidden="true" />
                <strong>{wardrobeStats.donated}</strong>
                <span>Donated</span>
              </div>
            </div>
          </section>

          <section className="home-actions">
            <h2>Quick actions</h2>

            <div className="actions-grid">
              <button
                type="button"
                className="action-card wardrobe-action"
                onClick={() => navigate('/wardrobe')}
              >
                <IonIcon icon={shirtOutline} aria-hidden="true" />
                <h3>My Wardrobe</h3>
                <p>Manage clothes & plan outfits</p>
              </button>

              <button
                type="button"
                className="action-card shopping-action"
                onClick={() => navigate('/shop-donate')}
              >
                <IonIcon icon={bagHandleOutline} aria-hidden="true" />
                <h3>Shop & Donate</h3>
                <p>Shop sustainably & give back</p>
              </button>
            </div>
          </section>

        </main>
      </IonContent>
    </IonPage>
  );
};

export default Home;
