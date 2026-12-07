
const SETTINGS_KEY = 'wheredrobe_settings';

const defaultSettings = {
  autoRotateQuotes: true
};

export const getSettings = () => {
  try {
    const savedSettings = localStorage.getItem(SETTINGS_KEY);

    return savedSettings
      ? { ...defaultSettings, ...JSON.parse(savedSettings) }
      : { ...defaultSettings };
  } catch {
    return { ...defaultSettings };
  }
};

export const saveSettings = (settings) => {
  localStorage.setItem(
    SETTINGS_KEY,
    JSON.stringify(settings)
  );
};
