import { tick } from 'svelte';
import { mode, setMode, userPrefersMode } from 'mode-watcher';
import type { ThemeController } from '@/lib/theme-transition.js';

export const modeWatcherTheme: ThemeController = {
    get mode() {
        return mode.current;
    },
    get preference() {
        return userPrefersMode.current;
    },
    async set(preference) {
        setMode(preference);
        await tick();
    },
};
