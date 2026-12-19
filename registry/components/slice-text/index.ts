import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import type { Snippet } from 'svelte';
import Root from './slice-text.svelte';

type SliceTextElement =
    | 'span'
    | 'div'
    | 'p'
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'strong'
    | 'em'
    | 'b'
    | 'i'
    | 'mark'
    | 'q'
    | 'cite'
    | 'code'
    | 'label'
    | 'legend'
    | 'caption'
    | 'figcaption'
    | 'summary'
    | 'dt'
    | 'dd'
    | 'li'
    | 'a'
    | 'button'
    | 'td'
    | 'th'
    | 'blockquote';

type SliceTextProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
    as?: SliceTextElement;
    text: string;
    trigger?: 'hover' | 'manual';
    cut?: 'horizontal' | 'diagonal';
    active?: boolean;
    topX?: number | string;
    topY?: number | string;
    bottomX?: number | string;
    bottomY?: number | string;
    easing?: string;
    children?: Snippet;
};

export { Root, Root as SliceText, type SliceTextProps, type SliceTextElement };
export default Root;
