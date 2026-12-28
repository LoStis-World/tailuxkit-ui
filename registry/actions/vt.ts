import { on } from 'svelte/events';
import { router } from '@inertiajs/svelte';
import type { Action } from 'svelte/action';

export type VtPreset =
    | 'fade'
    | 'slide'
    | 'slide-back'
    | 'slide-up'
    | 'zoom'
    | 'flip'
    | 'blur'
    | 'curve'
    | 'curtain'
    | 'box'
    | 'diagonal'
    | 'stack'
    | 'sweep'
    | 'tear'
    | 'zip'
    | 'tv'
    | 'columns'
    | 'glide'
    | 'silk'
    | 'hairline'
    | 'arch'
    | 'gallery'
    | 'peel'
    | 'poster'
    | 'wave'
    | 'cube'
    | 'scribble'
    | (string & {});

let clearTimer: ReturnType<typeof setTimeout> | undefined;
let listening = false;

function set(preset: string): void {
    clearTimeout(clearTimer);
    document.documentElement.dataset.vt = preset;

    if (!listening) {
        listening = true;
        router.on('finish', () => {
            clearTimeout(clearTimer);
            clearTimer = setTimeout(() => {
                delete document.documentElement.dataset.vt;
            }, 1600);
        });
    }
}

function isPlainClick(event: MouseEvent): boolean {
    return (
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey &&
        !event.defaultPrevented
    );
}

export function tagVt(event: MouseEvent, preset: VtPreset): void {
    if (isPlainClick(event)) {
        set(preset);
    }
}

export function themeTransition(event: MouseEvent, apply: () => void): void {
    const root = document.documentElement;
    const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reduced || typeof document.startViewTransition !== 'function') {
        apply();

        return;
    }

    const endRadius = Math.hypot(
        Math.max(event.clientX, window.innerWidth - event.clientX),
        Math.max(event.clientY, window.innerHeight - event.clientY),
    );

    root.style.setProperty('--vt-x', `${event.clientX}px`);
    root.style.setProperty('--vt-y', `${event.clientY}px`);
    root.style.setProperty('--vt-r', `${endRadius}px`);
    root.dataset.vt = 'theme';

    document.startViewTransition(apply).finished.finally(() => {
        delete root.dataset.vt;
        root.style.removeProperty('--vt-x');
        root.style.removeProperty('--vt-y');
        root.style.removeProperty('--vt-r');
    });
}

export const vt: Action<HTMLElement, VtPreset> = (node, preset) => {
    let current = preset;

    const off = on(node, 'click', (event) => tagVt(event, current), {
        capture: true,
    });

    return {
        update(next: VtPreset) {
            current = next;
        },
        destroy: off,
    };
};
