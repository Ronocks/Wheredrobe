export const DONATIONS_KEY = 'wheredrobe-donations';

export const getDonations = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem(DONATIONS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

/** Returns false if the donations couldn't be saved (e.g. storage is full). */
export const saveDonations = (donations) => {
  try {
    localStorage.setItem(DONATIONS_KEY, JSON.stringify(donations));
    return true;
  } catch {
    return false;
  }
};
