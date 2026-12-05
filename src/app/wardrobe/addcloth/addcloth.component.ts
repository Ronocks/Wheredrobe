import { Component, inject, signal } from '@angular/core';
import type { AbstractControl, ValidationErrors } from '@angular/forms';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {IonButton,IonButtons,IonContent,IonHeader,IonIcon,IonInput, IonItem, IonList, IonSelect,IonSelectOption,IonSpinner,IonTitle,IonToolbar,ModalController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { cameraOutline, refreshOutline } from 'ionicons/icons';

import type { ClothingGenre, ClothItem, ClothingSize, ClothingType } from '../clothitem.model';
import { ClothGen, ClothSize, ClothTyp } from '../clothitem.model';
import { ColNS } from '../colname.service';

const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
const PHOTO_MAX_DIMENSION = 600;

function notBlank(control: AbstractControl): ValidationErrors | null {
  const value = typeof control.value === 'string' ? control.value : '';
  return value.length > 0 && value.trim().length === 0 ? { blank: true } : null;
}

@Component({
  selector: 'app-add-item-modal',
  templateUrl: './addcloth.component.html',
  styleUrls: ['./addcloth.component.scss'],
  imports: [ReactiveFormsModule,IonHeader,IonToolbar,IonTitle,IonButtons,IonButton,IonContent,IonList,IonItem,IonInput,IonSelect,IonSelectOption,IonSpinner, IonIcon,],
})
export class AddItemModalComponent {
  private readonly modalCtrl = inject(ModalController);
  private readonly ColNm = inject(ColNS);

  readonly types = ClothTyp;
  readonly sizes = ClothSize;
  readonly genres = ClothGen;

  readonly PhPrev = signal<string | null>(null);
  readonly PhEr = signal<string | null>(null);
  readonly PhPro = signal(false);
  readonly ColLod = signal(false);
  readonly ColEr = signal<string | null>(null);
  readonly submitted = signal(false);

  readonly form = new FormGroup({
    photo: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, notBlank, Validators.minLength(2), Validators.maxLength(40)],
    }),
    colourHex: new FormControl('#3b82f6', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(/^#[0-9a-fA-F]{6}$/)],
    }),
    colourName: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, notBlank, Validators.maxLength(30)],
    }),
    size: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    genre: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    type: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  constructor() {
    addIcons({ cameraOutline, refreshOutline });
  }

  ShEr(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  NmEr(): string {
    const errors = this.form.controls.name.errors;
    if (errors?.['required'] || errors?.['blank']) return 'Please enter a name for the item.';
    if (errors?.['minlength']) return 'Name must be at least 2 characters.';
    if (errors?.['maxlength']) return 'Name must be 40 characters or fewer.';
    return '';
  }

  ColNmEr(): string {
    const errors = this.form.controls.colourName.errors;
    if (errors?.['maxlength']) return 'Colour name must be 30 characters or fewer.';
    return 'Please enter a colour name, or pick a colour to get a suggestion.';
  }

  async PhSel(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.form.controls.photo.markAsTouched();
    this.PhEr.set(null);

    if (!file) {
      return;
    }
    if (!file.type.startsWith('image/')) {
      this.PhEr.set('That file is not an image. Please choose a JPG, PNG or similar.');
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      this.PhEr.set('That image is larger than 10 MB. Please choose a smaller one.');
      return;
    }

    this.PhPro.set(true);
    try {
      const dataUrl = await this.compressImage(file);
      this.form.controls.photo.setValue(dataUrl);
      this.PhPrev.set(dataUrl);
    } catch {
      this.PhEr.set("That image couldn't be opened. Try a different one.");
    } finally {
      this.PhPro.set(false);
      input.value = '';
    }
  }

  async LkColNm(): Promise<void> {
    const hex = this.form.controls.colourHex.value;
    if (this.form.controls.colourHex.invalid) {
      return;
    }
    this.ColLod.set(true);
    this.ColEr.set(null);
    try {
      const name = await this.ColNm.GetCol(hex);
      this.form.controls.colourName.setValue(name);
      this.form.controls.colourName.markAsTouched();
    } catch (error) {
      const message = error instanceof Error ? error.message : "The colour lookup didn't work.";
      this.ColEr.set(`${message} You can type the colour name yourself.`);
    } finally {
      this.ColLod.set(false);
    }
  }

  cancel(): void {
    this.modalCtrl.dismiss(null, 'cancel');
  }

  save(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid || this.PhPro()) {
      return;
    }

    const value = this.form.getRawValue();
    const item: ClothItem = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      name: value.name.trim(),
      photo: value.photo,
      colourHex: value.colourHex,
      colourName: value.colourName.trim(),
      size: value.size as ClothingSize,
      genre: value.genre as ClothingGenre,
      type: value.type as ClothingType,
      createdAt: Date.now(),
    };
    this.modalCtrl.dismiss(item, 'save');
  }

  private compressImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, PHOTO_MAX_DIMENSION / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Canvas not supported'));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Image could not be loaded'));
      };
      img.src = url;
    });
  }
}
