
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonImg
} from '@ionic/angular';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonImg
  ],
})
export class Tab3Page {

  products = [
    {
      name: 'White Shirt',
      colour: 'White',
      price: 25,
      category: 'Casual Wear',
      description: 'A classic shirt for everyday outfits.',
      image: '/assets/images/white-shirt.jpg'
    },
    {
      name: 'Blue Jeans',
      colour: 'Blue',
      price: 35,
      category: 'Casual Wear',
      description: 'Comfortable jeans for everyday use.',
      image: '/assets/images/blue-jeans.jpg'
    },
    {
      name: 'Black Jacket',
      colour: 'Black',
      price: 45,
      category: 'Outerwear',
      description: 'A stylish jacket for a smart look.',
      image: '/assets/images/black-jacket.jpg'
    }
  ];

  constructor() {}

}
