import type { HTMLButtonAttributes, SVGAttributes } from 'svelte/elements';
import type { WithElementRef } from '@/lib/utils.js';
import type { ButtonSize, ButtonVariant } from '@/components/ui/button';
import Bars from './hamburger-bars.svelte';
import Root from './hamburger-icon.svelte';

export type HamburgerIconMorph =
    'spin' | 'elastic' | 'squeeze' | 'slash' | 'pair' | 'plus' | 'dots';

export type HamburgerBarsProps = SVGAttributes<SVGSVGElement> & {
    morph?: HamburgerIconMorph;
};

type HamburgerIconProps = WithElementRef<HTMLButtonAttributes> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    open?: boolean;
    morph?: HamburgerIconMorph;
    label?: string;
};

export {
    Root,
    Bars,
    Root as HamburgerIcon,
    Bars as HamburgerBars,
    type HamburgerIconProps,
};
export default Root;
