export type ObserverSettings = {
    elements?: Element | Element[] | NodeList | string | string[] | null;
    callback?: (
        target: Element,
        isIntersecting: boolean,
        direction: 'top' | 'bottom',
    ) => void;
    options?: IntersectionObserverInit;
    once?: boolean;
};

export function observer(settings: ObserverSettings): (() => void) | undefined {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
        console.warn('IntersectionObserver is not supported by this browser.');

        return undefined;
    }

    const {
        elements = null,
        callback = () => {},
        options = { rootMargin: '0px', threshold: 0 },
        once = true,
    } = settings;

    const io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
            if (!entry.rootBounds) {
                continue;
            }

            const direction =
                entry.boundingClientRect.top < entry.rootBounds.top
                    ? 'top'
                    : 'bottom';
            callback(entry.target, entry.isIntersecting, direction);

            if (once && entry.isIntersecting) {
                io.unobserve(entry.target);
            }
        }
    }, options);

    function observeOne(target: Element | string) {
        if (target instanceof Element) {
            io.observe(target);

            return;
        }

        const found = document.querySelectorAll(target);

        if (found.length === 0) {
            console.warn(`No elements found for selector "${target}".`);

            return;
        }

        found.forEach((el) => io.observe(el));
    }

    if (Array.isArray(elements) || elements instanceof NodeList) {
        elements.forEach((el) => observeOne(el as Element | string));
    } else if (elements) {
        observeOne(elements);
    }

    return () => io.disconnect();
}
