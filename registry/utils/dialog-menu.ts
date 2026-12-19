import { on } from 'svelte/events';
import { scrollLock } from '@/lib/scroll-lock.js';

export function dialogMenu(node: HTMLElement): (() => void) | undefined {
    const dialog = node.querySelector('dialog');

    if (!dialog) {
        return;
    }

    const invokers = 'command' in HTMLButtonElement.prototype;
    const unlock = scrollLock(dialog);

    let downOnBackdrop = false;

    const offDown = on(dialog, 'pointerdown', (event) => {
        downOnBackdrop = event.target === dialog;
    });

    const offClick = on(node, 'click', (event) => {
        const target = event.target as Element;

        if (target === dialog && downOnBackdrop) {
            dialog.close();

            return;
        }

        if (target.closest('dialog a')) {
            dialog.close();

            return;
        }

        const button = target.closest('button[commandfor]');

        if (invokers || !button) {
            return;
        }

        if (button.getAttribute('command') === 'close') {
            dialog.close();
        } else {
            dialog.showModal();
        }
    });

    return () => {
        offDown();
        offClick();
        unlock();
    };
}
