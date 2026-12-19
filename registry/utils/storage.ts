type StorageType = 'local' | 'session';

function attempt<T>(
    type: StorageType,
    run: (storage: Storage) => T,
): T | undefined {
    if (typeof window === 'undefined') {
        return undefined;
    }

    try {
        return run(
            type === 'session' ? window.sessionStorage : window.localStorage,
        );
    } catch {
        return undefined;
    }
}

export function getStorageItem(
    key: string,
    storageType: StorageType = 'local',
): string | null {
    return attempt(storageType, (storage) => storage.getItem(key)) ?? null;
}

export function setStorageItem(
    key: string,
    value: string,
    storageType: StorageType = 'local',
): void {
    attempt(storageType, (storage) => storage.setItem(key, value));
}

export function removeStorageItem(
    key: string,
    storageType: StorageType = 'local',
): void {
    attempt(storageType, (storage) => storage.removeItem(key));
}
