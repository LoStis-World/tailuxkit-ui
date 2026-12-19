import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './text-reveal.svelte';

type TextRevealElement =
    | 'p'
    | 'span'
    | 'div'
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'blockquote'
    | 'figcaption'
    | 'li'
    | 'dt'
    | 'dd';

type TextRevealProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
    as?: TextRevealElement;
    text: string;
    fill?: string;
    dim?: string;
    accent?: string;
    flash?: string;
    softness?: number;
    fallback?: boolean;
};

export {
    Root,
    Root as TextReveal,
    type TextRevealProps,
    type TextRevealElement,
};
export default Root;
