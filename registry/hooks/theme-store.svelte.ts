import { MediaQuery } from 'svelte/reactivity';
import {
    getStorageItem,
    removeStorageItem,
    setStorageItem,
} from '@/lib/storage.js';
import type {
    ThemeController,
    ThemeMode,
    ThemePreference,
} from '@/lib/theme-transition.js';

const STORAGE_KEY = 'theme';
const prefersDark = new MediaQuery('(prefers-color-scheme: dark)');
const stored = getStorageItem(STORAGE_KEY);

let preference = $state<ThemePreference>(
    stored === 'light' || stored === 'dark' ? stored : 'system',
);

function resolve(): ThemeMode {
    if (preference === 'system') {
        return prefersDark.current ? 'dark' : 'light';
    }

    return preference;
}

function apply(): void {
    const root = document.documentElement;
    const mode = resolve();

    root.classList.toggle('dark', mode === 'dark');
    root.style.colorScheme = mode;
}

if (typeof window !== 'undefined') {
    $effect.root(() => {
        $effect(apply);
    });
}

export const themeStore: ThemeController = {
    get mode() {
        return typeof window === 'undefined' ? undefined : resolve();
    },
    get preference() {
        return preference;
    },
    set(next) {
        preference = next;

        if (next === 'system') {
            removeStorageItem(STORAGE_KEY);
        } else {
            setStorageItem(STORAGE_KEY, next);
        }

        apply();
    },
};

export const themeInitScript = `(()=>{try{var p=localStorage.getItem('${STORAGE_KEY}');var d=p==='dark'||(p!=='light'&&matchMedia('(prefers-color-scheme: dark)').matches);var r=document.documentElement;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light'}catch(e){}})()`;
