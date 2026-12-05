import { Injectable, computed, signal } from '@angular/core';
import type { ClothItem } from './clothitem.model';

const ItemKey = 'wheredrobe.items';
const OutKey = 'wheredrobe.outfitPlan';

@Injectable({ providedIn: 'root' })
export class WardServ {
  private readonly ItemStat = signal<ClothItem[]>(this.load<ClothItem[]>(ItemKey, []));
  private readonly OutStat = signal<string[]>(this.load<string[]>(OutKey, []));

  readonly items = this.ItemStat.asReadonly();
  readonly OutId = this.OutStat.asReadonly();
  readonly OutItem = computed(() => {
    const items = this.ItemStat();
    return this.OutStat()
      .map((id) => items.find((item) => item.id === id))
      .filter((item): item is ClothItem => item !== undefined);
  });

  AddItem(item: ClothItem): boolean {
    const updated = [item, ...this.ItemStat()];
    if (!this.save(ItemKey, updated)) {
      return false;
    }
    this.ItemStat.set(updated);
    return true;
  }

  DelItem(id: string): void {
    this.ItemStat.update((items) => items.filter((item) => item.id !== id));
    this.OutStat.update((ids) => ids.filter((outfitId) => outfitId !== id));
    this.save(ItemKey, this.ItemStat());
    this.save(OutKey, this.OutStat());
  }

  IsOut(id: string): boolean {
    return this.OutStat().includes(id);
  }

  AddOut(id: string): void {
    if (this.IsOut(id)) {
      return;
    }
    this.OutStat.update((ids) => [...ids, id]);
    this.save(OutKey, this.OutStat());
  }

  RemOut(id: string): void {
    this.OutStat.update((ids) => ids.filter((outfitId) => outfitId !== id));
    this.save(OutKey, this.OutStat());
  }

  TogOut(id: string): void {
    if (this.IsOut(id)) {
      this.RemOut(id);
    } else {
      this.AddOut(id);
    }
  }

  CleanOut(): void {
    this.OutStat.set([]);
    this.save(OutKey, []);
  }

  private load<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) {
        return fallback;
      }
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as T) : fallback;
    } catch {
      return fallback;
    }
  }

  private save(key: string, value: unknown): boolean {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
}
