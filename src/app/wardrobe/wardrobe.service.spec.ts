import { TestBed } from '@angular/core/testing';

import type { ClothItem } from './clothitem.model';
import { WardServ } from './wardrobe.service';

function makeItem(id: string, name = 'Test item'): ClothItem {
  return {
    id,
    name,
    photo: 'data:image/jpeg;base64,AAAA',
    colourHex: '#000000',
    colourName: 'Black',
    size: 'M',
    genre: 'Casual',
    type: 'Top',
    createdAt: 0,
  };
}

describe('WardServ', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.resetTestingModule();
  });

  it('adds items and saves them to localStorage', () => {
    const service = TestBed.inject(WardServ);
    expect(service.AddItem(makeItem('a'))).toBe(true);
    expect(service.items().length).toBe(1);
    expect(JSON.parse(localStorage.getItem('wheredrobe.items') ?? '[]').length).toBe(1);
  });

  it('restores saved items and outfit plan when created again', () => {
    const first = TestBed.inject(WardServ);
    first.AddItem(makeItem('a'));
    first.AddOut('a');

    TestBed.resetTestingModule();
    const second = TestBed.inject(WardServ);
    expect(second.items().map((i) => i.id)).toEqual(['a']);
    expect(second.OutItem().map((i) => i.id)).toEqual(['a']);
  });

  it('adds and removes items from the outfit plan', () => {
    const service = TestBed.inject(WardServ);
    service.AddItem(makeItem('a'));
    service.AddItem(makeItem('b'));

    service.TogOut('a');
    service.AddOut('a'); // duplicate is ignored
    expect(service.OutId()).toEqual(['a']);

    service.TogOut('a');
    expect(service.OutId()).toEqual([]);
  });

  it('removes a deleted item from the outfit plan too', () => {
    const service = TestBed.inject(WardServ);
    service.AddItem(makeItem('a'));
    service.AddOut('a');
    service.DelItem('a');
    expect(service.items()).toEqual([]);
    expect(service.OutId()).toEqual([]);
  });

  it('falls back to an empty wardrobe if stored data is corrupted', () => {
    localStorage.setItem('wheredrobe.items', '{not json');
    const service = TestBed.inject(WardServ);
    expect(service.items()).toEqual([]);
  });
});
