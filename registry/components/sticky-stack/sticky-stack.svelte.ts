import { on } from 'svelte/events';

function scrollParent(node: HTMLElement): HTMLElement | Window {
    let el: HTMLElement | null = node.parentElement;

    while (el) {
        const { overflowY } = getComputedStyle(el);

        if (
            (overflowY === 'auto' || overflowY === 'scroll') &&
            el.scrollHeight > el.clientHeight
        ) {
            return el;
        }

        el = el.parentElement;
    }

    return window;
}

/**
 * The `prefers-reduced-motion` / `@supports not (animation-timeline: scroll())`
 * fallback for `<StickyStack shrink>`. One rAF-throttled scroll handler scales
 * and dims each card by how far the next card has risen over it.
 *
 * Lazily imported by the Root only when `shrink > 0` and the browser has no
 * scroll-driven animation. Returns a teardown.
 */
export function stickyStackShrink(
    root: HTMLElement,
    getShrink: () => number,
): () => void {
    const items = (): HTMLElement[] => [
        ...root.querySelectorAll<HTMLElement>(
            '[data-tlxk="sticky-stack-item"]',
        ),
    ];

    let frame = 0;

    function update(): void {
        frame = 0;
        const list = items();
        const shrink = getShrink();

        list.forEach((item, i) => {
            const next = list[i + 1];

            if (!next) {
                item.style.scale = '';
                item.style.filter = '';

                return;
            }

            const height = item.offsetHeight || 1;
            const covered = Math.max(
                0,
                Math.min(
                    1,
                    (item.getBoundingClientRect().top +
                        height -
                        next.getBoundingClientRect().top) /
                        height,
                ),
            );
            const s = 1 - shrink * covered;

            item.style.scale = `${s}`;
            item.style.filter = `brightness(${s})`;
        });
    }

    const target = scrollParent(root);
    const schedule = (): void => {
        if (!frame) {
            frame = requestAnimationFrame(update);
        }
    };

    const offScroll = on(target, 'scroll', schedule, { passive: true });
    const offResize = on(window, 'resize', schedule, { passive: true });

    update();

    return () => {
        offScroll();
        offResize();
        cancelAnimationFrame(frame);

        for (const item of items()) {
            item.style.scale = '';
            item.style.filter = '';
        }
    };
}
