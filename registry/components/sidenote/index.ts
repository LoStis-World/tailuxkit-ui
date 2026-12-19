import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root from './sidenotes.svelte';
import Note from './sidenote.svelte';

type SidenotesProps = WithElementRef<HTMLAttributes<HTMLDivElement>>;

type SidenoteProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
    label?: string;
};

export {
    Root,
    Root as Sidenotes,
    Note,
    Note as Sidenote,
    type SidenotesProps,
    type SidenoteProps,
};
