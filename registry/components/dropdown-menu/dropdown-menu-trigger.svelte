<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { PopoverTriggerChild } from '../popover/index.js';

    export type DropdownMenuTriggerChild = PopoverTriggerChild;
</script>

<script lang="ts">
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import { cn, type WithElementRef } from '@/lib/utils.js';
    import * as Popover from '../popover/index.js';
    import { getMenuContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        child,
        children,
        ...restProps
    }: WithElementRef<HTMLButtonAttributes, HTMLButtonElement> & {
        child?: Snippet<[DropdownMenuTriggerChild]>;
        children?: Snippet;
    } = $props();

    const ctx = getMenuContext();

    function onkeydown(event: KeyboardEvent) {
        if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            ctx.setOpenFrom(event.key === 'ArrowUp' ? 'last' : 'first');
            ctx.setOpen(true);
        }
    }
</script>

<Popover.Trigger
    bind:ref
    haspopup="menu"
    {onkeydown}
    {child}
    {...restProps}
    class={cn(className)}
>
    {@render children?.()}
</Popover.Trigger>
