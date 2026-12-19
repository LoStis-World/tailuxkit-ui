import type { HTMLAnchorAttributes } from 'svelte/elements';
import type { Snippet } from 'svelte';
import type { WithElementRef } from '@/lib/utils.js';
import type { ButtonSize, ButtonVariant } from '@/components/ui/button';
import Root from './back-to-top.svelte';

type BackToTopProps = WithElementRef<HTMLAnchorAttributes> & {
    look?: 'icon' | 'rail';
    variant?: ButtonVariant;
    size?: ButtonSize;
    range?: number | [number, number];
    progress?: boolean;
    scroller?: 'root' | 'nearest';
    label?: string;
    children?: Snippet;
};

export { Root, Root as BackToTop, type BackToTopProps };
export default Root;
