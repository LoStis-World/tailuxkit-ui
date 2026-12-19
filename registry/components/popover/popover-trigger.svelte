<script lang="ts" module>
    import type { Snippet } from 'svelte';

    export type PopoverTriggerChild = {
        props: Record<string, unknown> & { class: string };
        open: boolean;
    };
</script>

<script lang="ts">
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import { cn, type WithElementRef } from '@/lib/utils.js';
    import { getPopoverContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        haspopup = 'dialog',
        child,
        children,
        ...restProps
    }: WithElementRef<HTMLButtonAttributes, HTMLButtonElement> & {
        haspopup?: 'dialog' | 'menu' | 'listbox' | 'grid' | 'tree';
        child?: Snippet<[PopoverTriggerChild]>;
        children?: Snippet;
    } = $props();

    const ctx = getPopoverContext();

    const shared = $derived({
        ...restProps,
        'data-tlxk': 'popover-trigger',
        'data-state': ctx.open() ? 'open' : 'closed',
        'aria-haspopup': haspopup,
        'aria-expanded': ctx.open(),
        style: `anchor-name:${ctx.anchor}`,
        class: cn(className),
    });
</script>

{#if child}
    {@render child({
        props: {
            ...shared,
            type: 'button',
            onclick: () => ctx.setOpen(!ctx.open()),
        },
        open: ctx.open(),
    })}
{:else}
    <button bind:this={ref} type="button" popovertarget={ctx.id} {...shared}>
        {@render children?.()}
    </button>
{/if}
