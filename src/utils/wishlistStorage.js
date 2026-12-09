const WISHLIST_KEY = 'wheredrobe_wishlist';

export const getWishlist = () => {
  try {
    const saved = localStorage.getItem(WISHLIST_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveWishlist = (items) => {
  try {
    localStorage.setItem(
      WISHLIST_KEY,
      JSON.stringify(items)
    );

    return true;
  } catch {
    return false;
  }
};