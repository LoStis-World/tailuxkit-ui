import Root, {
    type CoverflowProps,
    type CoverflowPlay,
} from './coverflow.svelte';
import Item, { type CoverflowItemProps } from './coverflow-item.svelte';
import Previous, {
    coverflowControl,
    type CoverflowControlProps,
} from './coverflow-previous.svelte';
import Next from './coverflow-next.svelte';
import type {
    CoverflowContext,
    CoverflowMode,
    CoverflowDirection,
} from './context.js';

export {
    Root,
    Item,
    Previous,
    Next,
    Root as Coverflow,
    Item as CoverflowItem,
    Previous as CoverflowPrevious,
    Next as CoverflowNext,
    coverflowControl,
    type CoverflowProps,
    type CoverflowItemProps,
    type CoverflowControlProps,
    type CoverflowPlay,
    type CoverflowMode,
    type CoverflowDirection,
    type CoverflowContext,
};
