import type { HTMLButtonAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import type { ButtonSize, ButtonVariant } from '@/components/ui/button';
import Root from './hamburger-icon.svelte';

export type HamburgerIconMorph = 'spin' | 'elastic' | 'squeeze';

type HamburgerIconProps = WithElementRef<HTMLButtonAttributes> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    open?: boolean;
    morph?: HamburgerIconMorph;
};

export { Root, Root as HamburgerIcon, type HamburgerIconProps };
export default Root;
