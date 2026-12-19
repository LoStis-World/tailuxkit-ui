<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef, WithoutChildren } from '@/lib/utils.js';
    import { getScrollStepsContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: WithoutChildren<WithElementRef<HTMLAttributes<HTMLDivElement>>> & {
        children: Snippet;
    } = $props();

    const ctx = getScrollStepsContext();
    const index = ctx.claimIndex();
</script>

<div
    bind:this={ref}
    data-tlxk="scroll-steps-step"
    aria-hidden={ctx.active() !== index && !ctx.reducedMotion()}
    {...restProps}
    class={cn(
        'col-start-1 row-start-1 group-data-[side=start]/pin:group-has-data-[tlxk=scroll-steps-sticky]/pin:col-start-2 motion-safe:transition-opacity motion-safe:duration-400',
        ctx.active() === index
            ? 'motion-safe:opacity-100'
            : 'motion-safe:pointer-events-none motion-safe:opacity-0',
        className,
    )}
>
    {@render children()}
</div>
