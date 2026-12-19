<script lang="ts" module>
    import type { Snippet } from 'svelte';

    export type DialogTriggerChild = {
        props: Record<string, unknown> & { class: string };
        open: boolean;
    };
</script>

<script lang="ts">
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import { cn, type WithElementRef } from '@/lib/utils.js';
    import { getDialogContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        child,
        children,
        ...restProps
    }: WithElementRef<HTMLButtonAttributes, HTMLButtonElement> & {
        child?: Snippet<[DialogTriggerChild]>;
        children?: Snippet;
    } = $props();

    const ctx = getDialogContext();

    const shared = $derived({
        ...restProps,
        type: 'button' as const,
        'data-tlxk': 'dialog-trigger',
        commandfor: ctx.dialogId,
        command: 'show-modal' as const,
        'aria-haspopup': 'dialog' as const,
        'aria-expanded': ctx.open(),
        onclick: () => ctx.setOpen(true),
        class: cn(className),
    });
</script>

{#if child}
    {@render child({ props: shared, open: ctx.open() })}
{:else}
    <button bind:this={ref} {...shared}>
        {@render children?.()}
    </button>
{/if}
