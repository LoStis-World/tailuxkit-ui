import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './progressive-blur.svelte';

type ProgressiveBlurEdge = 'top' | 'bottom' | 'left' | 'right';

type ProgressiveBlurProps = WithElementRef<
    Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
    HTMLDivElement
> & {
    side?: ProgressiveBlurEdge | 'x' | 'y';
    size?: string;
    strength?: number;
    label?: string;
    children?: Snippet;
};

export {
    Root,
    Root as ProgressiveBlur,
    type ProgressiveBlurEdge,
    type ProgressiveBlurProps,
};
export default Root;
