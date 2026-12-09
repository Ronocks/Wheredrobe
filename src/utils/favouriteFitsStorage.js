const FAVOURITE_FITS_KEY = 'wheredrobe_favourite_fits';

export const getFavouriteFits = () => {
  try {
    const savedFits = JSON.parse(
      localStorage.getItem(FAVOURITE_FITS_KEY) || '[]'
    );

    return Array.isArray(savedFits) ? savedFits : [];
  } catch {
    return [];
  }
};

export const saveFavouriteFits = (fits) => {
  try {
    localStorage.setItem(
      FAVOURITE_FITS_KEY,
      JSON.stringify(fits)
    );

    return true;
  } catch {
    return false;
  }
};