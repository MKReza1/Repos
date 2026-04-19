import type { QRItem } from '../types';

const key = 'neonqr-items';

export function getLocalQRCodes(): QRItem[] {
  const raw = localStorage.getItem(key);
  return raw ? (JSON.parse(raw) as QRItem[]) : [];
}

export function saveLocalQRCode(item: QRItem) {
  const existing = getLocalQRCodes();
  localStorage.setItem(key, JSON.stringify([item, ...existing]));
}

export function deleteLocalQRCode(id: string) {
  const filtered = getLocalQRCodes().filter((item) => item.id !== id);
  localStorage.setItem(key, JSON.stringify(filtered));
}
