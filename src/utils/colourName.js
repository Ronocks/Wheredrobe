const BASE_URL = 'https://www.thecolorapi.com/id';
const TIMEOUT_MS = 8000;

/** Looks up a human-readable name for a hex colour using The Color API. */
export const getColourName = async (hex) => {
  const cleanHex = hex.replace('#', '');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`${BASE_URL}?hex=${encodeURIComponent(cleanHex)}`, {
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`The colour service responded with an error (${response.status}).`);
    }
    const data = await response.json();
    const name = data?.name?.value;
    if (!name) {
      throw new Error('The colour service did not return a name.');
    }
    return name;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('The colour service took too long to respond.', { cause: error });
    }
    if (error instanceof TypeError) {
      throw new Error('Could not reach the colour service. Check your connection.', { cause: error });
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
};
