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
    class={cn(
        '*:[--coverflow-progress:0] *:[--coverflow-active:0] *:[--cf-offset:0]',
        'col-start-1 row-start-1 [--cf-offset:calc(mod(var(--cf-position,0)_-_var(--coverflow-active,0)_+_max(1,var(--cf-count,1))/2,max(1,var(--cf-count,1)))_-_max(1,var(--cf-count,1))/2)]',
        'z-[round(nearest,1_-_abs(var(--cf-offset)),1)] opacity-[clamp(0,var(--coverflow-visible,2)_+_1_-_abs(var(--cf-offset)),1)]',
        'translate-x-[calc(var(--cf-offset)*var(--coverflow-spacing,55%))] translate-z-[calc(abs(var(--cf-offset))*var(--coverflow-depth,10rem)*-1)] translate-3d rotate-y-[calc(clamp(-1,var(--cf-offset),1)*var(--coverflow-angle,45deg)*-1)]',
        ctx.mode === 'step' && !isActive && 'cursor-pointer',
        className,
    )}
>
    {@render children()}
</svelte:element>
