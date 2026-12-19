import { getStorageItem, setStorageItem } from '@/lib/storage.js';

export type CookieConsent = Record<string, boolean>;

export function readConsent(
    storageKey = 'cookie-consent',
): CookieConsent | null {
    const stored = getStorageItem(storageKey);

    if (!stored) {
        return null;
    }

    try {
        return JSON.parse(stored) as CookieConsent;
    } catch {
        return null;
    }
}

export function saveConsent(
    consent: CookieConsent,
    storageKey = 'cookie-consent',
): void {
    setStorageItem(storageKey, JSON.stringify(consent));
}
