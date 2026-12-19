import { on } from 'svelte/events';

export function autohide(node: HTMLElement, threshold: number) {
    let last = window.scrollY;
    let frame = 0;

    const update = () => {
        frame = 0;
        const y = window.scrollY;
        const delta = y - last;

        if (y < threshold || delta < -4) {
            node.dataset.hidden = 'false';
        } else if (delta > 4) {
            node.dataset.hidden = 'true';
        }

        last = y;
    };

    const off = on(
        window,
        'scroll',
        () => {
            if (frame === 0) {
                frame = requestAnimationFrame(update);
            }
        },
        { passive: true },
    );

    return () => {
        off();
        cancelAnimationFrame(frame);
    };
}
