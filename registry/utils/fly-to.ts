export type FlyToOptions = {
    duration?: number;
    scale?: number;
    pulse?: boolean;
    to?: Pick<DOMRect, 'left' | 'top' | 'width' | 'height'>;
};

export async function flyTo(
    source: Element,
    target: Element,
    {
        duration = 650,
        scale = 0.2,
        pulse = true,
        to = target.getBoundingClientRect(),
    }: FlyToOptions = {},
): Promise<void> {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    const from = source.getBoundingClientRect();
    const x = to.left + to.width / 2 - from.left - from.width / 2;
    const y = to.top + to.height / 2 - from.top - from.height / 2;
    const tempo =
        parseFloat(
            getComputedStyle(source).getPropertyValue('--motion-tempo'),
        ) || 1;
    const copy = source.cloneNode(true) as HTMLElement;

    for (const element of [copy, ...copy.querySelectorAll('[id], [name]')]) {
        element.removeAttribute('id');
        element.removeAttribute('name');
    }

    if (
        source instanceof HTMLImageElement &&
        copy instanceof HTMLImageElement
    ) {
        copy.removeAttribute('srcset');
        copy.loading = 'eager';
        copy.src = source.currentSrc;
    }

    const drawings = source.querySelectorAll('canvas');

    copy.querySelectorAll('canvas').forEach((canvas, i) => {
        if (drawings[i].width && drawings[i].height) {
            canvas.getContext('2d')?.drawImage(drawings[i], 0, 0);
        }
    });

    copy.inert = true;
    copy.setAttribute('aria-hidden', 'true');
    copy.style.cssText += `;position:fixed;inset:auto;left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;margin:0;z-index:9999;pointer-events:none;transition:none;view-transition-name:none;translate:var(--arc-x) var(--arc-y)`;
    (source.closest('dialog[open], [popover]') ?? document.body).append(copy);

    const timing = { duration: duration * tempo, fill: 'forwards' as const };
    const early = 'cubic-bezier(0.1, 0.5, 0.4, 1)';
    const late = 'cubic-bezier(0.5, 0, 0.9, 0.6)';

    try {
        await Promise.all(
            [
                copy.animate([{ '--arc-x': '0px' }, { '--arc-x': `${x}px` }], {
                    ...timing,
                    easing: y > 0 ? early : late,
                }),
                copy.animate([{ '--arc-y': '0px' }, { '--arc-y': `${y}px` }], {
                    ...timing,
                    easing: y > 0 ? late : early,
                }),
                copy.animate(
                    [
                        { scale: 1, opacity: 1, easing: 'ease-out' },
                        { scale: Math.sqrt(scale) * 0.8, offset: 0.4 },
                        { opacity: 1, offset: 0.88 },
                        { scale, opacity: 0 },
                    ],
                    timing,
                ),
            ].map(({ finished }) => finished),
        );
    } finally {
        copy.remove();
    }

    if (pulse) {
        target.classList.remove('pulse-once');
        void (target as HTMLElement).offsetWidth;
        target.classList.add('pulse-once');
        target.addEventListener(
            'animationend',
            () => target.classList.remove('pulse-once'),
            { once: true },
        );
    }
}
