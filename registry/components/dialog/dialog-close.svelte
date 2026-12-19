<script lang="ts" module>
    import type { Snippet } from 'svelte';

    export type DialogCloseChild = {
        props: Record<string, unknown> & { class: string };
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
        child?: Snippet<[DialogCloseChild]>;
        children?: Snippet;
    } = $props();

    const ctx = getDialogContext();

    const shared = $derived({
        ...restProps,
        type: 'button' as const,
        'data-tlxk': 'dialog-close',
        commandfor: ctx.dialogId,
        command: 'close' as const,
        onclick: () => ctx.setOpen(false),
        class: cn(className),
    });
</script>

{#if child}
    {@render child({ props: shared })}
{:else}
    <button bind:this={ref} {...shared}>
        {#if children}
            {@render children()}
        {:else}
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                aria-hidden="true"
                class="size-4"
            >
                <path d="M6 6l12 12M18 6L6 18" />
            </svg>
            <span class="sr-only">Close</span>
        {/if}
    </button>
{/if}
