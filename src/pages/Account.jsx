import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonIcon,
  IonModal,
  IonButton,
  IonToggle,
} from '@ionic/react';

import {
  personOutline,
  createOutline,
  heartOutline,
  bagHandleOutline,
  giftOutline,
  settingsOutline,
  informationCircleOutline,
  chevronForwardOutline,
  refreshOutline,
  shieldCheckmarkOutline,
  shirtOutline,
} from 'ionicons/icons';

import { useState } from 'react';
import { getProfile, saveProfile } from '../utils/profileStorage';
import { getSettings, saveSettings } from '../utils/settingsStorage';
import { getDonations } from '../utils/donationStorage';
import {
  getFavouriteFits,
  saveFavouriteFits,
} from '../utils/favouriteFitsStorage';

import { getItems } from '../utils/wardrobeStorage';
import { getWishlist, saveWishlist } from '../utils/wishlistStorage';
import './Account.css';

const Account = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [profile, setProfile] = useState(getProfile);
  const [draftProfile, setDraftProfile] = useState(getProfile);
  const [profileError, setProfileError] = useState('');
  const [settings, setSettings] = useState(getSettings);
  const [settingsError, setSettingsError] = useState('');
  const [donations, setDonations] = useState(getDonations);
  const [favouriteFits, setFavouriteFits] = useState(getFavouriteFits);
  const [wardrobeItems, setWardrobeItems] = useState(getItems);
  const [favouriteFitsError, setFavouriteFitsError] = useState('');
  const [wishlist, setWishlist] = useState(getWishlist);
  const [wishlistError, setWishlistError] = useState('');

const removeFavouriteFit = (id) => {
  const updatedFits = getFavouriteFits().filter(
    (fit) => fit.id !== id
  );

  if (saveFavouriteFits(updatedFits)) {
    setFavouriteFits(updatedFits);
    setFavouriteFitsError('');
  } else {
    setFavouriteFitsError(
      'Unable to remove the saved outfit. Please try again.'
    );
  }
};
const removeWishlistItem = (id) => {
  const updatedWishlist = getWishlist().filter(
    (item) => item.id !== id
  );

  if (saveWishlist(updatedWishlist)) {
    setWishlist(updatedWishlist);
    setWishlistError('');
  } else {
    setWishlistError(
      'Unable to remove the wishlist item. Please try again.'
    );
  }
};
  const renderTile = (title, description, icon) => (
    <button
      type="button"
      className="account-tile"
      onClick={() => {
  if (title === 'My Donations') {
    setDonations(getDonations());
  }

  if (title === 'My Favourite Fits') {
    setFavouriteFits(getFavouriteFits());
    setWardrobeItems(getItems());
  }
  if (title === 'My Wishlist') {
  setWishlist(getWishlist());
  setWishlistError('');
}

  setActiveSection(title);
}}
    >
      <IonIcon
        icon={icon}
        className="account-tile-icon"
        aria-hidden="true"
      />

      <div className="account-tile-text">
        <h3>{title}</h3>
        {description && <p>{description}</p>}
      </div>

      <IonIcon
        icon={chevronForwardOutline}
        className="account-chevron"
        aria-hidden="true"
      />
    </button>
  );

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar className="account-toolbar">
          <IonTitle>My Account</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="account-content">
        <main className="account-container">

          <section className="profile-card">
            <div className="profile-avatar">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="Your profile photo"
                />
              ) : (
                <IonIcon
                  icon={personOutline}
                  aria-hidden="true"
                />
              )}
            </div>

            <h1>{profile.name || 'Fashion Lover'}</h1>
            <p>Your sustainable style journey</p>

            <button
              type="button"
              className="edit-profile-button"
              onClick={() => {
                setDraftProfile({ ...profile });
                setProfileError('');
                setActiveSection('Edit Profile');
              }}
            >
              <IonIcon
                icon={createOutline}
                aria-hidden="true"
              />
              Edit Profile
            </button>
          </section>

          <section className="account-section">
            <h2>My Style</h2>

            <div className="account-menu">

              {renderTile(
                'My Favourite Fits',
                'View your saved outfits',
                heartOutline
              )}

              {renderTile(
                'My Wishlist',
                'Items you would love to own',
                bagHandleOutline
              )}

              {renderTile(
                'My Donations',
                'Your clothing donation history',
                giftOutline
              )}

            </div>
          </section>

          <section className="account-section">
            <h2>More</h2>

            <div className="account-menu">

              {renderTile(
                'Settings',
                '',
                settingsOutline
              )}

              {renderTile(
                'About WhereDrobe',
                '',
                informationCircleOutline
              )}

            </div>
          </section>

        </main>
      </IonContent>

      <IonModal
        className={
          activeSection === 'About WhereDrobe'
            ? 'about-modal'
            : ''
        }
        isOpen={activeSection !== null}
        onDidDismiss={() => setActiveSection(null)}
      >
        <IonHeader>
          <IonToolbar className="account-toolbar">
            <IonTitle>{activeSection}</IonTitle>

            <IonButton
              slot="end"
              fill="clear"
              onClick={() => setActiveSection(null)}
            >
              Close
            </IonButton>
          </IonToolbar>
        </IonHeader>

        <IonContent className="ion-padding">

          {activeSection === 'Edit Profile' ? (
            <form
              className="profile-form"
              onSubmit={(event) => {
                event.preventDefault();

                const name = draftProfile.name.trim();

                if (!name) {
                  setProfileError(
                    'Please enter your full name.'
                  );
                  return;
                }

                const updatedProfile = {
                  name,
                  photo: draftProfile.photo
                };

                try {
                  saveProfile(updatedProfile);
                  setProfile(updatedProfile);
                  setProfileError('');
                  setActiveSection(null);
                } catch {
                  setProfileError(
                    'Unable to save your profile. Please try again.'
                  );
                }
              }}
              noValidate
            >

              <div className="profile-photo-editor">

                <div className="profile-avatar">
                  {draftProfile.photo ? (
                    <img
                      src={draftProfile.photo}
                      alt="Profile preview"
                    />
                  ) : (
                    <IonIcon
                      icon={personOutline}
                      aria-hidden="true"
                    />
                  )}
                </div>

                <label htmlFor="profile-photo">
                  Profile Photo
                </label>

                <input
                  id="profile-photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(event) => {
                    const file = event.target.files[0];

                    if (!file) return;

                    if (
                      ![
                        'image/jpeg',
                        'image/png',
                        'image/webp'
                      ].includes(file.type)
                    ) {
                      setProfileError(
                        'Please select a JPG, PNG or WebP image.'
                      );
                      return;
                    }

                    if (file.size > 1024 * 1024) {
                      setProfileError(
                        'Profile photo must be less than 1 MB.'
                      );
                      return;
                    }

                    const reader = new FileReader();

                    reader.onload = () => {
                      setDraftProfile((previous) => ({
                        ...previous,
                        photo: reader.result
                      }));

                      setProfileError('');
                    };

                    reader.onerror = () => {
                      setProfileError(
                        'Unable to read the selected image.'
                      );
                    };

                    reader.readAsDataURL(file);
                  }}
                />

                {draftProfile.photo && (
                  <button
                    type="button"
                    className="remove-photo-button"
                    onClick={() => {
                      setDraftProfile((previous) => ({
                        ...previous,
                        photo: ''
                      }));

                      document.getElementById(
                        'profile-photo'
                      ).value = '';

                      setProfileError('');
                    }}
                  >
                    Remove Photo
                  </button>
                )}

              </div>

              <label htmlFor="profile-name">
                Full Name
              </label>

              <input
                id="profile-name"
                type="text"
                placeholder="Enter your full name"
                value={draftProfile.name}
                maxLength={60}
                autoComplete="name"
                onChange={(event) =>
                  setDraftProfile({
                    ...draftProfile,
                    name: event.target.value
                  })
                }
                required
              />

              {profileError && (
                <p className="profile-error" role="alert">
                  {profileError}
                </p>
              )}

              <button
                type="submit"
                className="profile-save-button"
              >
                Save
              </button>

            </form>

          ) : activeSection === 'Settings' ? (

            <div className="settings-container">

              <section className="settings-section">
                <h2>Display Preferences</h2>

                <div className="settings-card">
                  <IonIcon
                    icon={refreshOutline}
                    className="settings-icon"
                    aria-hidden="true"
                  />

                  <div className="settings-text">
                    <h3>Auto-rotate quotes</h3>
                    <p>
                      Automatically change fashion quotes on Home.
                    </p>
                  </div>

                  <IonToggle
                    className="settings-toggle"
                    aria-label="Auto-rotate quotes"
                    checked={settings.autoRotateQuotes}
                    onIonChange={(event) => {
                      const updatedSettings = {
                        ...settings,
                        autoRotateQuotes: event.detail.checked
                      };

                      try {
                        saveSettings(updatedSettings);
                        setSettings(updatedSettings);
                        setSettingsError('');
                      } catch {
                        setSettingsError(
                          'Unable to save settings. Please try again.'
                        );
                      }
                    }}
                  />
                </div>

                {settingsError && (
                  <p className="profile-error" role="alert">
                    {settingsError}
                  </p>
                )}
              </section>

              <section className="settings-section">
                <h2>Data & Privacy</h2>

                <div className="settings-card">
                  <IonIcon
                    icon={shieldCheckmarkOutline}
                    className="settings-icon"
                    aria-hidden="true"
                  />

                  <div className="settings-text">
                    <h3>Your privacy</h3>
                    <p>
                      Your profile information is stored locally
                      on your device. No account registration
                      is required.
                    </p>
                  </div>
                </div>
              </section>

            </div>

          ) : activeSection === 'About WhereDrobe' ? (

            <div className="about-container">

              <section className="about-brand">
                <IonIcon
                  icon={shirtOutline}
                  className="about-brand-icon"
                  aria-hidden="true"
                />

                <h1>WhereDrobe</h1>
                <p>Dress smart...Rethink fashion!!</p>
              </section>

              <p className="about-description">
                WhereDrobe helps you rediscover your wardrobe,
                explore fresh outfit combinations, make thoughtful
                shopping decisions and give clothes you no longer
                wear a second life.
              </p>

              <section className="about-values">
                <h2>What We Believe In</h2>

                <div className="about-value-card">
                  <IonIcon
                    icon={shirtOutline}
                    className="about-value-icon"
                    aria-hidden="true"
                  />

                  <div>
                    <h3>Wear More</h3>
                    <p>Make the most of what you already own</p>
                  </div>
                </div>

                <div className="about-value-card">
                  <IonIcon
                    icon={bagHandleOutline}
                    className="about-value-icon"
                    aria-hidden="true"
                  />

                  <div>
                    <h3>Shop Smarter</h3>
                    <p>Make thoughtful fashion choices</p>
                  </div>
                </div>

                <div className="about-value-card">
                  <IonIcon
                    icon={heartOutline}
                    className="about-value-icon"
                    aria-hidden="true"
                  />

                  <div>
                    <h3>Give Back</h3>
                    <p>
                      Share the clothes you no longer wear with others
                    </p>
                  </div>
                </div>
              </section>

              <footer className="about-footer">
                <p>Fashion with a purpose</p>
                <span>Web and Mobile Technologies · 2026</span>
              </footer>

            </div>

          ) : activeSection === 'My Donations' ? (

            <div className="account-donations-container">

              {donations.length === 0 ? (
                <div className="account-empty-state">
                  <IonIcon
                    icon={giftOutline}
                    aria-hidden="true"
                  />

                  <h2>No donations yet</h2>

                  <p>
                    Your submitted clothing donations will appear here.
                    Give your clothes a second life!
                  </p>
                </div>
              ) : (
                <>
                  <h2 className="account-list-heading">
                    Your Donation History
                  </h2>

                  <p className="account-list-summary">
                    {donations.length} submitted {donations.length === 1
                      ? 'donation'
                      : 'donations'}
                  </p>

                  {donations.map((item) => (
                    <article
                      className="account-donation-card"
                      key={item.id}
                    >
                      {item.image && (
                        <img
                          className="account-donation-image"
                          src={item.image}
                          alt={item.name}
                        />
                      )}

                      <div className="account-donation-details">
                        <h3>{item.name}</h3>

                        <p>
                          <strong>Category:</strong> {item.category}
                        </p>

                        <p>
                          <strong>Condition:</strong> {item.condition}
                        </p>

                        {item.description && (
                          <p>{item.description}</p>
                        )}

                        <span className="account-donation-status">
                          Submitted
                        </span>
                      </div>
                    </article>
                  ))}
                </>
              )}

            </div>

          ) : activeSection === 'My Favourite Fits' ? (

  <div className="account-fits-container">

    {favouriteFitsError && (
      <p className="profile-error" role="alert">
        {favouriteFitsError}
      </p>
    )}

    {favouriteFits.length === 0 ? (
      <div className="account-empty-state">
        <IonIcon icon={heartOutline} aria-hidden="true" />

        <h2>No favourite fits yet</h2>

        <p>
          Create an outfit in your wardrobe and save it
          to build your collection of favourite looks.
        </p>
      </div>
    ) : (
      <>
        <h2 className="account-list-heading">
          Your Favourite Fits
        </h2>

        <p className="account-list-summary">
          {favouriteFits.length} saved{' '}
          {favouriteFits.length === 1 ? 'outfit' : 'outfits'}
        </p>

        {favouriteFits.map((fit) => {
          const availableItems = fit.itemIds
            .map((id) =>
              wardrobeItems.find((item) => item.id === id)
            )
            .filter(Boolean);

          const missingCount =
            fit.itemIds.length - availableItems.length;

          return (
            <article
              className="account-fit-card"
              key={fit.id}
            >
              <div className="account-fit-header">
                <h3>{fit.name}</h3>

                <button
                  type="button"
                  className="account-fit-remove"
                  onClick={() => removeFavouriteFit(fit.id)}
                  aria-label={`Remove outfit ${fit.name}`}
                >
                  Remove
                </button>
              </div>

              <p className="account-fit-count">
                {availableItems.length} available{' '}
                {availableItems.length === 1 ? 'item' : 'items'}
              </p>

              {missingCount > 0 && (
                <p className="account-fit-warning">
                  {missingCount}{' '}
                  {missingCount === 1
                    ? 'clothing item is'
                    : 'clothing items are'}{' '}
                  no longer available in your wardrobe.
                </p>
              )}

              <div className="account-fit-items">
                {availableItems.map((item) => (
                  <div
                    className="account-fit-item"
                    key={item.id}
                  >
                    <img
                      src={item.photo}
                      alt={item.name}
                    />

                    <h4>{item.name}</h4>

                    <p>{item.type} · {item.genre}</p>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </>
    )}

  </div>

) : activeSection === 'My Wishlist' ? (

  <div className="account-wishlist-container">

    {wishlistError && (
      <p className="profile-error" role="alert">
        {wishlistError}
      </p>
    )}

    {wishlist.length === 0 ? (
      <div className="account-empty-state">
        <IonIcon
          icon={bagHandleOutline}
          aria-hidden="true"
        />

        <h2>Your wishlist is empty</h2>

        <p>
          Explore Shop & Donate and save your favourite
          shopping categories for later.
        </p>
      </div>
    ) : (
      <>
        <h2 className="account-list-heading">
          Your Shopping Wishlist
        </h2>

        <p className="account-list-summary">
          {wishlist.length} saved{' '}
          {wishlist.length === 1 ? 'category' : 'categories'}
        </p>

        {wishlist.map((item) => (
          <article
            className="account-wishlist-card"
            key={item.id}
          >
            <IonIcon
              icon={bagHandleOutline}
              className="account-wishlist-icon"
              aria-hidden="true"
            />

            <div className="account-wishlist-details">
              <h3>{item.name}</h3>

              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="account-wishlist-link"
              >
                Explore Collection
              </a>
            </div>

            <button
              type="button"
              className="account-fit-remove"
              onClick={() => removeWishlistItem(item.id)}
              aria-label={`Remove ${item.name} from wishlist`}
            >
              Remove
            </button>
          </article>
        ))}
      </>
    )}

  </div>

) : null}

        </IonContent>
      </IonModal>
    </IonPage>
  );
};

export default Account;