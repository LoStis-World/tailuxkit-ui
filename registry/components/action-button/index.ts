import type { Snippet } from 'svelte';
import type { ButtonProps } from '@/components/ui/button';
import Root from './action-button.svelte';

export type ActionButtonEffect =
    | 'none'
    | 'detach'
    | 'halo'
    | 'launch'
    | 'forward'
    | 'swap'
    | 'shift'
    | 'reveal'
    | 'viewfinder'
    | 'dock'
    | 'rollover'
    | 'underline'
    | 'split'
    | 'lift'
    | 'swipe'
    | 'rise'
    | 'glint'
    | 'press'
    | 'stretch'
    | 'flood';

export type ActionLink = {
    label: string;
    href: string;
    variant?: ButtonProps['variant'];
    effect?: ActionButtonEffect;
};

type ActionButtonProps = ButtonProps & {
    effect?: ActionButtonEffect;
    icon?: Snippet;
};

export { Root, Root as ActionButton, type ActionButtonProps };
export default Root;
