import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './rating.svelte';

type RatingProps = WithElementRef<
    Omit<HTMLAttributes<HTMLElement>, 'children'>
> & {
    value?: number;
    max?: number;
    name?: string;
    label?: string;
};

export { Root, Root as Rating, type RatingProps };
export default Root;
