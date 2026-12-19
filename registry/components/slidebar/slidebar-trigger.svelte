<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLButtonAttributes } from 'svelte/elements';

    export type SlidebarTriggerChild = {
        props: Record<string, unknown> & { class: string };
        open: boolean;
    };
</script>

<script lang="ts">
    import { cn, type WithElementRef } from '@/lib/utils.js';
    import { slidebar } from './slidebar.svelte';
    import { getSlidebarContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        controlClass,
        style,
        child,
        children,
        ...restProps
    }: WithElementRef<HTMLButtonAttributes, HTMLButtonElement> & {
        controlClass?: string;
        child?: Snippet<[SlidebarTriggerChild]>;
        children?: Snippet;
    } = $props();

    const ctx = getSlidebarContext();
    const styles = slidebar({ position: ctx.position });

    const controlProps = $derived({
        ...restProps,
        type: 'button' as const,
        'data-tlxk': 'slidebar-trigger',
        'data-state': ctx.open() ? 'open' : 'closed',
        'aria-expanded': ctx.open(),
        'aria-controls': ctx.panelId,
        'aria-label': ctx.open() ? `Close ${ctx.label}` : `Open ${ctx.label}`,
        onclick: ctx.toggle,
        class: cn(styles.control(), controlClass),
    });
</script>

<div
    data-tlxk="slidebar-tab"
    data-state={ctx.open() ? 'open' : 'closed'}
    class={cn(styles.tab(), className)}
    style:translate={ctx.drift()}
    style:will-change={ctx.near() ? 'translate' : undefined}
    {style}
>
    {#if child}
        {@render child({ props: controlProps, open: ctx.open() })}
    {:else}
        <button bind:this={ref} {...controlProps}>
            {@render children?.()}
        </button>
    {/if}
</div>
