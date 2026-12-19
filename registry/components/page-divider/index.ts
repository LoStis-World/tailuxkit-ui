import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './page-divider.svelte';

export type PageDividerVariant =
    | 'tilt'
    | 'curve'
    | 'waves'
    | 'triangle'
    | 'arrow'
    | 'zigzag'
    | 'steps'
    | 'liquid'
    | 'papercut'
    | 'pixel'
    | 'notch';

type PageDividerProps = WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: PageDividerVariant;
    flipX?: boolean;
    flipY?: boolean;
    horizontalPosition?: number;
};

export { Root, Root as PageDivider, type PageDividerProps };
export default Root;
