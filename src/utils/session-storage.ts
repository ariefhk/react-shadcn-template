function getStorage(): Storage | null {
  if (typeof window === 'undefined' || !window.sessionStorage) {
    return null;
  }

  return window.sessionStorage;
}

// Function to get data from session storage
export function getSessionStorageData(keyName: string) {
  const storage = getStorage();
  if (!storage) {
    return null;
  }

  try {
    const savedItem = storage.getItem(keyName);
    // Check if the saved item looks like a JSON object or array before parsing
    if (savedItem && (savedItem.startsWith('{') || savedItem.startsWith('['))) {
      return JSON.parse(savedItem);
    }
    return savedItem;
  } catch (error) {
    console.error(`Error parsing sessionStorage item '${keyName}':`, error);
    return null;
  }
}

// Function to save data to session storage
export function saveSessionStorageData(keyName: string, value: unknown) {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  try {
    if (typeof value === 'object' && value !== null) {
      storage.setItem(keyName, JSON.stringify(value));
    } else {
      storage.setItem(keyName, String(value));
    }
  } catch (error) {
    console.error(`Error saving sessionStorage item '${keyName}':`, error);
  }
}

// Function to delete data from session storage
export function deleteSessionStorageData(keyName: string) {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  try {
    storage.removeItem(keyName);
  } catch (error) {
    console.error(`Error removing sessionStorage item '${keyName}':`, error);
  }
}

// Function to update data in session storage
export function updateSessionStorageData(keyName: string, updateVal: unknown) {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  try {
    const item = storage.getItem(keyName);
    if (!item) {
      return;
    }

    if (typeof updateVal === 'object' && updateVal !== null) {
      storage.setItem(keyName, JSON.stringify(updateVal));
    } else {
      storage.setItem(keyName, String(updateVal));
    }
  } catch (error) {
    console.error(`Error updating sessionStorage item '${keyName}':`, error);
  }
}

export function clearSessionStorage() {
  const storage = getStorage();
  if (!storage) {
    return;
  }

  try {
    storage.clear();
  } catch (error) {
    console.error('Error clearing sessionStorage:', error);
  }
}
