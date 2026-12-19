import type { ClassValue, HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './fliptext.svelte';

type FliptextElement =
    | 'p'
    | 'span'
    | 'div'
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
    | 'u'
    | 's'
    | 'small'
    | 'mark'
    | 'q'
    | 'cite'
    | 'abbr'
    | 'code'
    | 'sub'
    | 'sup'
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

type FliptextProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
    as?: FliptextElement;
    text: string;
    direction?: 'up' | 'down' | 'left' | 'right';
    trigger?: 'hover' | 'manual';
    active?: boolean;
    animated?: boolean;
    letterClasses?:
        ClassValue | ((letter: string, index: number) => ClassValue);
    flipTransition?: {
        delay?: number;
        duration?: number | string;
        easing?: string;
    };
};

export { Root, Root as Fliptext, type FliptextProps, type FliptextElement };
export default Root;
