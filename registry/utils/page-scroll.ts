export function pageScroll(root: HTMLElement): () => void {
    const targets = [
        ...(root.classList.contains('page-scroll') ? [root] : []),
        ...root.querySelectorAll<HTMLElement>('.page-scroll'),
    ];

    if (
        targets.length === 0 ||
        matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
        return () => {};
    }

    let frame = 0;

    const update = () => {
        frame = 0;

        for (const target of targets) {
            const range =
                parseFloat(
                    getComputedStyle(target).getPropertyValue(
                        '--page-scroll-range',
                    ),
                ) || 200;
            const progress = Math.min(1, Math.max(0, window.scrollY / range));

            target.style.setProperty('--page-scroll', String(progress));
        }
    };

    const onScroll = () => {
        if (frame === 0) {
            frame = requestAnimationFrame(update);
        }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
        window.removeEventListener('scroll', onScroll);
        cancelAnimationFrame(frame);

        for (const target of targets) {
            target.style.removeProperty('--page-scroll');
        }
    };
}
