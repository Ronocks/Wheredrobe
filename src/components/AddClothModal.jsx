import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonList,
  IonModal,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { cameraOutline, refreshOutline } from 'ionicons/icons';
import { useRef, useState } from 'react';

import { getColourName } from '../utils/colourName';
import { CLOTH_GENRES, CLOTH_SIZES, CLOTH_TYPES, createItemId } from '../utils/wardrobeStorage';
import './AddClothModal.css';

const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
const PHOTO_MAX_DIMENSION = 600;
const HEX_PATTERN = /^#[0-9a-fA-F]{6}$/;

const emptyForm = {
  photo: '',
  name: '',
  colourHex: '#3b82f6',
  colourName: '',
  size: '',
  genre: '',
  type: '',
};

/** Shrinks the photo so it fits comfortably in localStorage. */
const compressImage = (file) =>
  new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, PHOTO_MAX_DIMENSION / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      URL.revokeObjectURL(url);
      if (!ctx) {
        reject(new Error('Canvas not supported'));
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.7));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Image could not be loaded'));
    };
    img.src = url;
  });

const validate = (form) => {
  const errors = {};
  const name = form.name.trim();
  const colourName = form.colourName.trim();

  if (!form.photo) errors.photo = 'Please add a photo of the item.';

  if (!name) errors.name = 'Please enter a name for the item.';
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.';
  else if (form.name.length > 40) errors.name = 'Name must be 40 characters or fewer.';

  if (!HEX_PATTERN.test(form.colourHex)) errors.colourHex = 'Please pick a valid colour.';

  if (form.colourName.length > 30) errors.colourName = 'Colour name must be 30 characters or fewer.';
  else if (!colourName) errors.colourName = 'Please enter a colour name, or pick a colour to get a suggestion.';

  if (!form.type) errors.type = 'Please choose a type.';
  if (!form.size) errors.size = 'Please choose a size.';
  if (!form.genre) errors.genre = 'Please choose a genre.';

  return errors;
};

const AddClothModal = ({ isOpen, onCancel, onSave }) => {
  const fileInput = useRef(null);
  const colourTimer = useRef(null);
  const [form, setForm] = useState(emptyForm);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [photoError, setPhotoError] = useState(null);
  const [photoProcessing, setPhotoProcessing] = useState(false);
  const [colourLoading, setColourLoading] = useState(false);
  const [colourError, setColourError] = useState(null);

  const errors = validate(form);
  const hasErrors = Object.keys(errors).length > 0;
  const showError = (field) => Boolean(errors[field]) && (touched[field] || submitted);

  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const touch = (field) => setTouched((current) => ({ ...current, [field]: true }));

  const reset = () => {
    clearTimeout(colourTimer.current);
    setForm(emptyForm);
    setTouched({});
    setSubmitted(false);
    setPhotoError(null);
    setPhotoProcessing(false);
    setColourLoading(false);
    setColourError(null);
  };

  const handlePhoto = async (event) => {
    const input = event.target;
    const file = input.files?.[0];
    touch('photo');
    setPhotoError(null);

    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPhotoError('That file is not an image. Please choose a JPG, PNG or similar.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError('That image is larger than 10 MB. Please choose a smaller one.');
      return;
    }

    setPhotoProcessing(true);
    try {
      setField('photo', await compressImage(file));
    } catch {
      setPhotoError("That image couldn't be opened. Try a different one.");
    } finally {
      setPhotoProcessing(false);
      input.value = '';
    }
  };

  const lookUpColourName = async (hex = form.colourHex) => {
    if (!HEX_PATTERN.test(hex)) return;
    setColourLoading(true);
    setColourError(null);
    try {
      setField('colourName', await getColourName(hex));
      touch('colourName');
    } catch (error) {
      const message = error instanceof Error ? error.message : "The colour lookup didn't work.";
      setColourError(`${message} You can type the colour name yourself.`);
    } finally {
      setColourLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    if (hasErrors || photoProcessing) return;

    onSave({
      id: createItemId(),
      name: form.name.trim(),
      photo: form.photo,
      colourHex: form.colourHex,
      colourName: form.colourName.trim(),
      size: form.size,
      genre: form.genre,
      type: form.type,
      createdAt: Date.now(),
    });
  };

  const renderSelect = (field, label, options) => (
    <>
      <IonItem>
        <IonSelect
          label={label}
          labelPlacement="stacked"
          placeholder={`Select a ${label.toLowerCase()}`}
          interface="popover"
          interfaceOptions={{ cssClass: 'wd-theme' }}
          value={form[field] || undefined}
          onIonChange={(e) => setField(field, e.detail.value ?? '')}
          onIonDismiss={() => touch(field)}
        >
          {options.map((option) => (
            <IonSelectOption key={option} value={option}>
              {option}
            </IonSelectOption>
          ))}
        </IonSelect>
      </IonItem>
      {showError(field) && (
        <p className="error" role="alert">
          {errors[field]}
        </p>
      )}
    </>
  );

  return (
    <IonModal
      className="wd-theme add-cloth-modal"
      isOpen={isOpen}
      onDidDismiss={() => {
        reset();
        onCancel();
      }}
    >
      <IonHeader className="ion-no-border">
        <IonToolbar className="add-cloth-toolbar">
          <IonButtons slot="start">
            <IonButton onClick={onCancel}>Cancel</IonButton>
          </IonButtons>
          <IonTitle>Add item</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding add-cloth">
        <form onSubmit={handleSubmit} noValidate>
          <section className="photo-section">
            <h2 className="field-label" id="photo-label">
              Photo
            </h2>
            <div className={`photo-preview ${showError('photo') || photoError ? 'has-error' : ''}`}>
              {photoProcessing ? (
                <IonSpinner name="crescent" aria-label="Processing photo" />
              ) : form.photo ? (
                <img src={form.photo} alt="Preview of the selected photo" />
              ) : (
                <span className="placeholder">No photo selected</span>
              )}
            </div>
            <input
              ref={fileInput}
              className="visually-hidden"
              type="file"
              accept="image/*"
              aria-labelledby="photo-label"
              onChange={handlePhoto}
            />
            <button type="button" className="photo-button" onClick={() => fileInput.current?.click()}>
              <IonIcon icon={cameraOutline} aria-hidden="true" />
              {form.photo ? 'Change photo' : 'Choose photo'}
            </button>
            {photoError ? (
              <p className="error" role="alert">
                {photoError}
              </p>
            ) : (
              showError('photo') && (
                <p className="error" role="alert">
                  {errors.photo}
                </p>
              )
            )}
          </section>

          <IonList lines="full" className="add-cloth-list">
            <IonItem>
              <IonInput
                label="Name"
                labelPlacement="stacked"
                placeholder="e.g. Blue denim jacket"
                maxlength={40}
                counter
                autocapitalize="sentences"
                value={form.name}
                onIonInput={(e) => setField('name', e.detail.value ?? '')}
                onIonBlur={() => touch('name')}
              />
            </IonItem>
            {showError('name') && (
              <p className="error" role="alert">
                {errors.name}
              </p>
            )}

            <IonItem>
              <div className="colour-row">
                <label htmlFor="colour-picker" className="field-label">
                  Colour
                </label>
                <input
                  id="colour-picker"
                  type="color"
                  value={form.colourHex}
                  onChange={(e) => {
                    const hex = e.target.value;
                    setField('colourHex', hex);
                    clearTimeout(colourTimer.current);
                    colourTimer.current = setTimeout(() => lookUpColourName(hex), 400);
                  }}
                />
                {colourLoading && <IonSpinner name="dots" aria-label="Looking up colour name" />}
              </div>
            </IonItem>
            <IonItem>
              <IonInput
                label="Colour name"
                labelPlacement="stacked"
                placeholder="Pick a colour above to get a suggestion"
                maxlength={30}
                value={form.colourName}
                onIonInput={(e) => setField('colourName', e.detail.value ?? '')}
                onIonBlur={() => touch('colourName')}
              />
            </IonItem>
            {colourError && (
              <div className="error api-error" role="alert">
                <span>{colourError}</span>
                <IonButton size="small" fill="clear" onClick={() => lookUpColourName()}>
                  <IonIcon slot="start" icon={refreshOutline} aria-hidden="true" />
                  Retry
                </IonButton>
              </div>
            )}
            {showError('colourName') && (
              <p className="error" role="alert">
                {errors.colourName}
              </p>
            )}

            {renderSelect('type', 'Type', CLOTH_TYPES)}
            {renderSelect('size', 'Size', CLOTH_SIZES)}
            {renderSelect('genre', 'Genre', CLOTH_GENRES)}
          </IonList>

          {submitted && hasErrors && (
            <p className="error summary" role="alert">
              Please fix the highlighted fields before saving.
            </p>
          )}

          <button className="save-button" type="submit">
            Save item
          </button>
        </form>
      </IonContent>
    </IonModal>
  );
};

export default AddClothModal;
