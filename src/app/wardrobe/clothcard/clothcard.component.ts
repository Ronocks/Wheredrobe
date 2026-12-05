import { Component, input, output } from '@angular/core';
import {IonButton,IonCard,IonCardContent,IonCardHeader,IonCardSubtitle,IonCardTitle,IonIcon,} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addCircleOutline, removeCircleOutline, trashOutline } from 'ionicons/icons';
import type { ClothItem } from '../clothitem.model';

@Component({
  selector: 'app-clothing-card',
  templateUrl: './clothcard.component.html',
  styleUrls: ['./clothcard.component.scss'],
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonIcon],
})

export class ClothCard {
  readonly item = input.required<ClothItem>();
  readonly InOut = input(false);
  readonly ShowDel = input(true);

  readonly ToggOut = output<ClothItem>();
  readonly DelI = output<ClothItem>();

  constructor() {
    addIcons({ addCircleOutline, removeCircleOutline, trashOutline });
  }
}
