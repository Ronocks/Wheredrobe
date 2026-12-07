
const PROFILE_KEY = 'wheredrobe_profile';

const defaultProfile = {
  name: '',
  photo: ''
};

export const getProfile = () => {
  try {
    const savedProfile = localStorage.getItem(PROFILE_KEY);

    return savedProfile
      ? { ...defaultProfile, ...JSON.parse(savedProfile) }
      : { ...defaultProfile };
  } catch {
    return { ...defaultProfile };
  }
};

export const saveProfile = (profile) => {
  localStorage.setItem(
    PROFILE_KEY,
    JSON.stringify({
      name: profile.name,
      photo: profile.photo
    })
  );
};