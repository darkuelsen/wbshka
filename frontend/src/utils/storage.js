// frontend/src/utils/storage.js
const STORAGE_KEYS = ['wb_token', 'supplierId', 'warehouseId'];

export const loadSettings = () =>
  STORAGE_KEYS.reduce((acc, k) => ({ ...acc, [k]: localStorage.getItem(k) || '' }), {});

export const saveSettings = obj =>
  STORAGE_KEYS.forEach(k => localStorage.setItem(k, obj[k] || ''));