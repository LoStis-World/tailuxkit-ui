import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './marquee.svelte';

type MarqueeProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
    children: Snippet;
    as?: 'div' | 'section';
    direction?: 'forwards' | 'backwards';
    duration?: string;
    gap?: string;
    pauseOnHover?: boolean;
    playing?: boolean;
    pauseButton?: boolean;
    pauseLabel?: string;
};

export { Root, Root as Marquee, type MarqueeProps };
export default Root;
