<script lang="ts">
    import { Button, type ButtonProps } from '@/components/ui/button';
    import HamburgerBars from './hamburger-bars.svelte';
    import type { HamburgerIconProps } from './index.js';

    let {
        ref = $bindable(null),
        open = $bindable(false),
        morph = 'spin',
        label,
        variant = 'ghost',
        size = label ? 'default' : 'icon',
        onclick,
        ...restProps
    }: HamburgerIconProps = $props();

    function handleClick(event: MouseEvent) {
        open = !open;
        onclick?.(
            event as MouseEvent & {
                currentTarget: EventTarget & HTMLButtonElement;
            },
        );
    }
</script>

<Button
    bind:ref
    {variant}
    {size}
    data-tlxk="hamburger-icon"
    data-state={open ? 'open' : 'closed'}
    aria-expanded={open}
    aria-label={label ? undefined : open ? 'Close menu' : 'Open menu'}
    {...restProps as ButtonProps}
    onclick={handleClick}
>
    {label}
    <HamburgerBars {morph} class={label ? 'size-5' : 'size-3/5'} />
</Button>
