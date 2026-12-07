import { beforeEach, describe, expect, it } from 'vitest';

import { getItems, getOutfitIds, saveItems, saveOutfitIds } from './wardrobeStorage';

const makeItem = (id: string) => ({
  id,
  name: 'Test item',
  photo: 'data:image/jpeg;base64,AAAA',
  colourHex: '#000000',
  colourName: 'Black',
  size: 'M',
  genre: 'Casual',
  type: 'Top',
  createdAt: 0,
});

describe('wardrobeStorage', () => {
  beforeEach(() => localStorage.clear());

  it('saves items and reads them back', () => {
    expect(saveItems([makeItem('a')])).toBe(true);
    expect(getItems().map((i: { id: string }) => i.id)).toEqual(['a']);
  });

  it('saves the outfit plan and reads it back', () => {
    saveOutfitIds(['a', 'b']);
    expect(getOutfitIds()).toEqual(['a', 'b']);
  });

  it('starts empty when nothing is stored', () => {
    expect(getItems()).toEqual([]);
    expect(getOutfitIds()).toEqual([]);
  });

  it('falls back to an empty wardrobe if stored data is corrupted', () => {
    localStorage.setItem('wheredrobe.items', '{not json');
    expect(getItems()).toEqual([]);
  });
});
