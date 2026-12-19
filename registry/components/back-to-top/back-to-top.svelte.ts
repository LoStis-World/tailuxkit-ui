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
 * The `@supports not (animation-timeline: scroll())` fallback for `<BackToTop>`.
 * One rAF-throttled scroll handler flips `data-visible` once the scroll passes
 * `revealStart` and writes the 0-1 scroll ratio to `--btt-progress` for the ring.
 *
 * Lazily imported by the component only where scroll-driven animation is
 * missing. Returns a teardown.
 */
export function backToTopFallback(
    button: HTMLElement,
    options: { scroller: 'root' | 'nearest'; revealStart: number },
): () => void {
    const host = options.scroller === 'nearest' ? scrollParent(button) : window;

    let frame = 0;

    function measure(): [number, number] {
        if (host instanceof Window) {
            const doc = document.documentElement;

            return [window.scrollY, doc.scrollHeight - window.innerHeight];
        }

        return [host.scrollTop, host.scrollHeight - host.clientHeight];
    }

    function update(): void {
        frame = 0;
        const [scrolled, max] = measure();
        const ratio = max > 0 ? Math.min(1, scrolled / max) : 0;

        button.dataset.visible = String(scrolled >= options.revealStart);
        button.style.setProperty('--btt-progress', String(ratio));
    }

    function schedule(): void {
        if (!frame) {
            frame = requestAnimationFrame(update);
        }
    }

    update();
    const offScroll = on(host, 'scroll', schedule, { passive: true });
    const offResize = on(window, 'resize', schedule, { passive: true });

    return () => {
        offScroll();
        offResize();
        cancelAnimationFrame(frame);
        delete button.dataset.visible;
        button.style.removeProperty('--btt-progress');
    };
}
