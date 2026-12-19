import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './dock.svelte';
import Item from './dock-item.svelte';

type DockProps = WithElementRef<HTMLAttributes<HTMLUListElement>> & {
    size?: string;
    magnification?: number;
};

type DockItemProps = WithElementRef<
    Omit<HTMLAnchorAttributes, 'children'>,
    HTMLElement
> & {
    label: string;
    href?: string;
    children: Snippet;
};

export {
    Root,
    Root as Dock,
    Item,
    Item as DockItem,
    type DockProps,
    type DockItemProps,
};
