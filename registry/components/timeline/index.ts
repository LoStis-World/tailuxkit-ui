import type { Snippet } from 'svelte';
import type { HTMLLiAttributes, HTMLOlAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './timeline.svelte';
import Item from './timeline-item.svelte';

type TimelineProps = WithElementRef<HTMLOlAttributes, HTMLOListElement> & {
    align?: 'start' | 'alternate';
    fill?: boolean;
};

type TimelineItemProps = WithElementRef<HTMLLiAttributes, HTMLLIElement> & {
    date?: string;
    datetime?: string;
    icon?: Snippet;
};

export {
    Root,
    Root as Timeline,
    Item,
    Item as TimelineItem,
    type TimelineProps,
    type TimelineItemProps,
};
