const DB_NAME = 'lets-do-it-offline';
const DB_VERSION = 2;
const STORE = 'content';

function openDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') return reject(new Error('IndexedDB is unavailable.'));
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (db.objectStoreNames.contains(STORE)) db.deleteObjectStore(STORE);
      const store = db.createObjectStore(STORE, { keyPath: 'key' });
      store.createIndex('accountId', 'accountId', { unique: false });
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('Could not open offline storage.'));
  });
}

function validRecord(item) { return item && typeof item.key === 'string' && typeof item.type === 'string' && Object.prototype.hasOwnProperty.call(item, 'value'); }
function matchesAccount(item, accountId) { return validRecord(item) && (!item.accountId || (accountId && item.accountId === accountId)); }

export async function offlineList(accountId = '') {
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE, 'readonly').objectStore(STORE).getAll();
    request.onsuccess = () => resolve((request.result || []).filter((item) => matchesAccount(item, accountId)));
    request.onerror = () => reject(request.error);
  });
}

export async function offlinePut(key, value, meta = {}) {
  if (meta.type === 'private' && !meta.accountId) throw new Error('An account is required for private offline content.');
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const request = db.transaction(STORE, 'readwrite').objectStore(STORE).put({ key, value, ...meta, updatedAt: new Date().toISOString() });
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function offlineRemove(key, accountId = '') {
  const db = await openDb();
  const store = db.transaction(STORE, 'readwrite').objectStore(STORE);
  return new Promise((resolve, reject) => {
    const get = store.get(key);
    get.onsuccess = () => { if (get.result && matchesAccount(get.result, accountId)) store.delete(key); resolve(); };
    get.onerror = () => reject(get.error);
  });
}

export async function offlineClear(accountId = '', includePublic = true) {
  const db = await openDb();
  const transaction = db.transaction(STORE, 'readwrite');
  const store = transaction.objectStore(STORE);
  return new Promise((resolve, reject) => {
    const request = store.getAll();
    request.onsuccess = () => (request.result || []).forEach((item) => { if (!accountId || item.accountId === accountId || (includePublic && !item.accountId)) store.delete(item.key); });
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
  });
}

export function formatBytes(bytes) { if (!bytes) return '0 KB'; const units = ['B', 'KB', 'MB', 'GB']; const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1); return `${(bytes / (1024 ** index)).toFixed(index ? 1 : 0)} ${units[index]}`; }
