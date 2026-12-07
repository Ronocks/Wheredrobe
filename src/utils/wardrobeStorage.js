export const CLOTH_TYPES = ['Top', 'Bottom', 'Dress', 'Outerwear', 'Shoes', 'Accessory'];
export const CLOTH_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'One size'];
export const CLOTH_GENRES = ['Casual', 'Formal', 'Sport', 'Streetwear', 'Party', 'Workwear'];

export const ITEMS_KEY = 'wheredrobe.items';
export const OUTFIT_KEY = 'wheredrobe.outfitPlan';

const loadList = (key) => {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveList = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

export const getItems = () => loadList(ITEMS_KEY);
export const saveItems = (items) => saveList(ITEMS_KEY, items);

export const getOutfitIds = () => loadList(OUTFIT_KEY);
export const saveOutfitIds = (ids) => saveList(OUTFIT_KEY, ids);

export const createItemId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
