<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef, WithoutChildren } from '@/lib/utils.js';
    import {
        getScrollStepsContext,
        type ScrollStepsStickyArgs,
    } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: WithoutChildren<WithElementRef<HTMLAttributes<HTMLDivElement>>> & {
        children: Snippet<[ScrollStepsStickyArgs]>;
    } = $props();

    const ctx = getScrollStepsContext();
</script>

<div
    bind:this={ref}
    data-tlxk="scroll-steps-sticky"
    {...restProps}
    class={cn(
        'col-start-1 row-start-1 min-w-0 group-data-[side=end]/pin:col-start-2 motion-reduce:-order-1',
        className,
    )}
>
    {@render children({ index: ctx.active(), progress: ctx.progress() })}
</div>
