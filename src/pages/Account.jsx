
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
import './Account.css';

const Account = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [profile, setProfile] = useState(getProfile);
  const [draftProfile, setDraftProfile] = useState(getProfile);
  const [profileError, setProfileError] = useState('');
  const [settings, setSettings] = useState(getSettings);
  const [settingsError, setSettingsError] = useState('');

  const renderTile = (title, description, icon) => (
    <button
      type="button"
      className="account-tile"
      onClick={() => setActiveSection(title)}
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
  className={activeSection === 'About WhereDrobe' ? 'about-modal' : ''}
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
          <p>Automatically change fashion quotes on Home.</p>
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
) : (
  <p>This section is under development.</p>
)}

        </IonContent>
      </IonModal>
    </IonPage>
  );
};

export default Account;