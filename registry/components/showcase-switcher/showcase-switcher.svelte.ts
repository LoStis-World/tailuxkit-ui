import { on } from 'svelte/events';
import { observer } from '@/lib/observer.js';

export function autoAdvance(
    root: HTMLElement,
    { next }: { next: () => void },
): () => void {
    const stopEnd = on(root, 'animationend', (event) => {
        const tile = event.target as HTMLElement;

        if (
            event.animationName === 'sw-fill' &&
            tile.matches('[data-tlxk="showcase-switcher-trigger"][data-active]')
        ) {
            next();
        }
    });

    const stopObserving = observer({
        elements: root,
        once: false,
        callback: (_target, isIntersecting) => {
            root.toggleAttribute('data-sw-idle', !isIntersecting);
        },
    });

    return () => {
        stopEnd();
        stopObserving?.();
    };
}
