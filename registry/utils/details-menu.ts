import { on } from 'svelte/events';

export function detailsMenu(details: HTMLDetailsElement): () => void {
    const offKey = on(document, 'keydown', (event) => {
        if (event.key === 'Escape' && details.open) {
            details.open = false;
            details.querySelector('summary')?.focus();
        }
    });

    const offDown = on(document, 'pointerdown', (event) => {
        if (details.open && !details.contains(event.target as Node)) {
            details.open = false;
        }
    });

    const offClick = on(details, 'click', (event) => {
        if ((event.target as Element).closest('a')) {
            details.open = false;
        }
    });

    return () => {
        offKey();
        offDown();
        offClick();
    };
}
