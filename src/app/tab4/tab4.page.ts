
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButton
} from '@ionic/angular';

@Component({
  selector: 'app-tab4',
  templateUrl: './tab4.page.html',
  styleUrls: ['./tab4.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    CommonModule,
    FormsModule
  ],
})
export class Tab4Page implements OnInit {

  clothingName = '';
  category = '';
  condition = '';
  description = '';

  imagePreview: string | null = null;

  donations: any[] = [];

  ngOnInit() {
    const savedDonations = localStorage.getItem('wheredrobe-donations');

    if (savedDonations) {
      try {
        this.donations = JSON.parse(savedDonations);
      } catch {
        this.donations = [];
      }
    }
  }

  onImageSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      const file = input.files[0];

      if (!file.type.startsWith('image/')) {
        alert('Please select an image.');
        return;
      }

      const reader = new FileReader();

      reader.onload = () => {
        this.imagePreview = reader.result as string;
      };

      reader.readAsDataURL(file);
    }
  }

  submitDonation() {
    if (!this.clothingName || !this.category || !this.condition) {
      alert('Please complete the clothing name, category and condition.');
      return;
    }

    const donation = {
      name: this.clothingName,
      category: this.category,
      condition: this.condition,
      description: this.description,
      image: this.imagePreview
    };

    this.donations.push(donation);

    try {
      localStorage.setItem(
        'wheredrobe-donations',
        JSON.stringify(this.donations)
      );
    } catch {
      this.donations.pop();
      alert('Storage is full. Please choose a smaller photo.');
      return;
    }

    alert('Your donation was saved successfully!');

    this.clothingName = '';
    this.category = '';
    this.condition = '';
    this.description = '';
    this.imagePreview = null;
  }

}
