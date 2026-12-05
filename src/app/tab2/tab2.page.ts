import { Component, computed, inject, signal } from '@angular/core';
import {
  AlertController,
  IonBadge,
  IonButton,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonSelect,
  IonSelectOption,
  IonTitle,
  IonToolbar,
  ModalController,
  ToastController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { add, shirtOutline } from 'ionicons/icons';

import { LogoComponent } from '../logo/logo.component';
import { AddItemModalComponent } from '../wardrobe/addcloth/addcloth.component';
import { ClothCard } from '../wardrobe/clothcard/clothcard.component';
import type { ClothItem, ClothingType } from '../wardrobe/clothitem.model';
import { ClothTyp } from '../wardrobe/clothitem.model';
import { WardServ } from '../wardrobe/wardrobe.service';

type Tab2View = 'wardrobe' | 'outfit';
type TypeFilter = ClothingType | 'All';

/**
 * Tab 2: the wardrobe and outfit planner.
 * The user adds clothes, searches or filters them, and picks items for an outfit.
 */
@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonBadge,
    IonSearchbar,
    IonItem,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonIcon,
    IonFab,
    IonFabButton,
    ClothCard,
    LogoComponent,
  ],
})
export class Tab2Page {
  private readonly wardrobe = inject(WardServ);
  private readonly modalCtrl = inject(ModalController);
  private readonly alertCtrl = inject(AlertController);
  private readonly toastCtrl = inject(ToastController);

  readonly types = ClothTyp;

  readonly view = signal<Tab2View>('wardrobe');
  readonly searchTerm = signal('');
  readonly typeFilter = signal<TypeFilter>('All');

  readonly items = this.wardrobe.items;
  readonly outfitItems = this.wardrobe.OutItem;
  readonly outfitIds = this.wardrobe.OutId;

  /** Items after applying the search box and the type filter. */
  readonly filteredItems = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const type = this.typeFilter();
    return this.items().filter((item) => {
      const matchesType = type === 'All' || item.type === type;
      const matchesSearch =
        term === '' ||
        [item.name, item.colourName, item.genre, item.type, item.size].some((field) =>
          field.toLowerCase().includes(term),
        );
      return matchesType && matchesSearch;
    });
  });

  constructor() {
    addIcons({ add, shirtOutline });
  }

  setView(value: unknown): void {
    if (value === 'wardrobe' || value === 'outfit') {
      this.view.set(value);
    }
  }

  onSearch(event: CustomEvent<{ value?: string | null }>): void {
    this.searchTerm.set(event.detail.value ?? '');
  }

  onTypeFilter(event: CustomEvent<{ value?: unknown }>): void {
    const value = event.detail.value;
    this.typeFilter.set(this.isTypeFilter(value) ? value : 'All');
  }

  isInOutfit(id: string): boolean {
    return this.outfitIds().includes(id);
  }

  async openAddItem(): Promise<void> {
    const modal = await this.modalCtrl.create({ component: AddItemModalComponent });
    await modal.present();

    const { data, role } = await modal.onWillDismiss<ClothItem>();
    if (role !== 'save' || !data) {
      return;
    }
    if (this.wardrobe.AddItem(data)) {
      await this.showToast(`${data.name} added to your wardrobe.`, 'success');
    } else {
      await this.showToast("Couldn't save the item. Your device storage might be full.", 'danger');
    }
  }

  async toggleOutfit(item: ClothItem): Promise<void> {
    const wasInOutfit = this.isInOutfit(item.id);
    this.wardrobe.TogOut(item.id);
    await this.showToast(wasInOutfit ? `${item.name} removed from outfit.` : `${item.name} added to outfit.`);
  }

  async confirmDelete(item: ClothItem): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Delete item?',
      message: `"${item.name}" will be removed from your wardrobe and outfit plan.`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Delete', role: 'destructive', handler: () => this.wardrobe.DelItem(item.id) },
      ],
    });
    await alert.present();
  }

  async confirmClearOutfit(): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: 'Clear outfit?',
      message: 'All items will be removed from your outfit plan. They stay in your wardrobe.',
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        { text: 'Clear', role: 'destructive', handler: () => this.wardrobe.CleanOut() },
      ],
    });
    await alert.present();
  }

  private isTypeFilter(value: unknown): value is TypeFilter {
    return value === 'All' || (ClothTyp as readonly unknown[]).includes(value);
  }

  private async showToast(message: string, color: 'success' | 'danger' | 'dark' = 'dark'): Promise<void> {
    const toast = await this.toastCtrl.create({ message, duration: 2000, color, position: 'top' });
    await toast.present();
  }
}
