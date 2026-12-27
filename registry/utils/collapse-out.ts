import { cubicOut } from 'svelte/easing';
import type { TransitionConfig } from 'svelte/transition';

export type CollapseOutOptions = {
    axis?: 'x' | 'y';
    duration?: number;
    skip?: boolean;
};

export function collapseOut(
    node: HTMLElement,
    { axis = 'y', duration = 150, skip = false }: CollapseOutOptions = {},
): TransitionConfig {
    if (skip || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return { duration: 0 };
    }

    let container = node.parentElement;

    while (container && getComputedStyle(container).display === 'contents') {
        container = container.parentElement;
    }

    const style = getComputedStyle(node);
    const spacing = container && getComputedStyle(container);
    const tempo = parseFloat(style.getPropertyValue('--motion-tempo')) || 1;
    const [side, size, margin, gap] =
        axis === 'x'
            ? ([
                  'margin-inline-end',
                  node.offsetWidth,
                  style.marginInlineEnd,
                  spacing?.columnGap,
              ] as const)
            : ([
                  'margin-block-end',
                  node.offsetHeight,
                  style.marginBlockEnd,
                  spacing?.rowGap,
              ] as const);
    const start = parseFloat(margin) || 0;
    const distance = size + start + (parseFloat(gap ?? '') || 0);

    return {
        duration: duration * tempo,
        easing: cubicOut,
        css: (t, u) =>
            `opacity: ${t}; scale: ${1 - u * 0.1}; ${side}: ${start - distance * u}px; pointer-events: none;`,
    };
}
