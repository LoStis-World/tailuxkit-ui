<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CoverflowItemProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        as?: 'div' | 'article' | 'figure' | 'li';
        children: Snippet;
    };
</script>

<script lang="ts">
    import { onDestroy } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { getCoverflowContext } from './context.js';

    let {
        ref = $bindable(null),
        as = 'div',
        class: className,
        children,
        ...restProps
    }: CoverflowItemProps = $props();

    const ctx = getCoverflowContext();
    const id = ctx.register();

    onDestroy(() => ctx.unregister(id));

    const position = $derived(ctx.position(id));
    const isActive = $derived.by(() => {
        const count = ctx.count();

        if (count === 0) {
            return false;
        }

        const normalized = ((Math.round(ctx.active()) % count) + count) % count;

        return normalized === position;
    });
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="coverflow-item"
    role={ctx.mode === 'step' ? 'group' : undefined}
    aria-roledescription={ctx.mode === 'step' ? 'slide' : undefined}
    aria-label={ctx.mode === 'step'
        ? `${position + 1} of ${ctx.count()}`
        : undefined}
    style:--cf-position={position}
    onclick={ctx.mode === 'step' && !isActive
        ? () => ctx.goto(position)
        : undefined}
    {...restProps}
    class={cn(ctx.mode === 'step' && !isActive && 'cursor-pointer', className)}
>
    {@render children()}
</svelte:element>
