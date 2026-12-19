import { on } from 'svelte/events';

const keys = new Map<string, Set<HTMLElement>>();
let stopListening: (() => void) | undefined;

function press(key: string, pressed: boolean): void {
    for (const element of keys.get(key.toLowerCase()) ?? []) {
        element.toggleAttribute('data-pressed', pressed);
    }
}

function releaseAll(): void {
    for (const elements of keys.values()) {
        for (const element of elements) {
            element.removeAttribute('data-pressed');
        }
    }
}

function start(): () => void {
    const offDown = on(window, 'keydown', (event) => {
        if (!event.repeat) {
            press(event.key, true);
        }
    });
    const offUp = on(window, 'keyup', (event) => press(event.key, false));
    const offBlur = on(window, 'blur', releaseAll);

    return () => {
        offDown();
        offUp();
        offBlur();
    };
}

export function listenKey(element: HTMLElement, key: string): () => void {
    const name = key.toLowerCase();
    const elements = keys.get(name) ?? new Set<HTMLElement>();

    elements.add(element);
    keys.set(name, elements);
    stopListening ??= start();

    return () => {
        element.removeAttribute('data-pressed');
        elements.delete(element);

        if (elements.size === 0) {
            keys.delete(name);
        }

        if (keys.size === 0) {
            stopListening?.();
            stopListening = undefined;
        }
    };
}
