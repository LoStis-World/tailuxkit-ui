import { on } from 'svelte/events';

export function clickOutside(node: HTMLElement, callback: () => void) {
    function checkTarget({ target }: PointerEvent) {
        if (node.contains(target as Node)) {
            return;
        }

        callback();
    }

    const off = on(document.body, 'pointerdown', checkTarget);

    return {
        update(newCallback: () => void) {
            callback = newCallback;
        },
        destroy() {
            off();
        },
    };
}
