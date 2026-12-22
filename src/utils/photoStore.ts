const DB_NAME = 'chi_media_store';
const STORE_NAME = 'photos';
const DB_VERSION = 1;

function openPhotoDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') {
    return Promise.resolve(null);
  }
  return new Promise((resolve) => {
    try {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

function readLocalFallback(slotId: string): string | null {
  try {
    return localStorage.getItem(`chi_photo_${slotId}`);
  } catch {
    return null;
  }
}

function writeLocalFallback(slotId: string, dataUrl: string): void {
  try {
    localStorage.setItem(`chi_photo_${slotId}`, dataUrl);
  } catch {
    // Quota exceeded or storage blocked; keep photo in active session memory only.
  }
}

function removeLocalFallback(slotId: string): void {
  try {
    localStorage.removeItem(`chi_photo_${slotId}`);
  } catch {
    // Ignore storage removal errors.
  }
}

export async function loadPhoto(slotId: string): Promise<string | null> {
  const db = await openPhotoDb();
  if (!db) {
    return readLocalFallback(slotId);
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(slotId);
      req.onsuccess = () => {
        db.close();
        const result = typeof req.result === 'string' ? req.result : null;
        resolve(result ?? readLocalFallback(slotId));
      };
      req.onerror = () => {
        db.close();
        resolve(readLocalFallback(slotId));
      };
    } catch {
      db.close();
      resolve(readLocalFallback(slotId));
    }
  });
}

export async function savePhoto(slotId: string, dataUrl: string): Promise<void> {
  const db = await openPhotoDb();
  if (!db) {
    writeLocalFallback(slotId, dataUrl);
    return;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(dataUrl, slotId);
      req.onsuccess = () => {
        db.close();
        removeLocalFallback(slotId);
        resolve();
      };
      req.onerror = () => {
        db.close();
        writeLocalFallback(slotId, dataUrl);
        resolve();
      };
    } catch {
      db.close();
      writeLocalFallback(slotId, dataUrl);
      resolve();
    }
  });
}

export async function deletePhoto(slotId: string): Promise<void> {
  removeLocalFallback(slotId);
  const db = await openPhotoDb();
  if (!db) {
    return;
  }
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete(slotId);
      tx.oncomplete = () => {
        db.close();
        resolve();
      };
      tx.onerror = () => {
        db.close();
        resolve();
      };
    } catch {
      db.close();
      resolve();
    }
  });
}
