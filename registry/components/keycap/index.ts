import type { HTMLAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import Root, { type KeycapVariant } from './keycap.svelte';
import Group from './keycap-group.svelte';

type KeycapProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
    variant?: KeycapVariant;
    color?: string;
    listen?: string;
};

export {
    Root,
    Root as Keycap,
    Group,
    Group as KeycapGroup,
    type KeycapProps,
    type KeycapVariant,
};
export default Root;
