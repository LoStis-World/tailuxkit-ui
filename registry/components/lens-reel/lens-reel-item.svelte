<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LensReelItemProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        as?: 'div' | 'article' | 'figure' | 'li';
        children: Snippet;
    };
</script>

<script lang="ts">
    import { onDestroy } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { getLensReelContext } from './context.js';

    let {
        ref = $bindable(null),
        as = 'div',
        class: className,
        children,
        ...restProps
    }: LensReelItemProps = $props();

    const ctx = getLensReelContext();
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
    data-tlxk="lens-reel-item"
    role={ctx.mode === 'step' ? 'group' : undefined}
    aria-roledescription={ctx.mode === 'step' ? 'slide' : undefined}
    aria-label={ctx.mode === 'step'
        ? `${position + 1} of ${ctx.count()}`
        : undefined}
    style:--lr-position={position}
    onclick={ctx.mode === 'step' && !isActive
        ? () => ctx.goto(position)
        : undefined}
    {...restProps}
    class={cn(
        '*:[--lens-reel-progress:0] *:[--lens-reel-active:0] *:[--lr-offset:0]',
        'supports-[scale:mod(3,2)]:col-start-1 supports-[scale:mod(3,2)]:row-start-1 supports-[scale:mod(3,2)]:[--lr-span:max(1,var(--lr-count,1))] supports-[scale:mod(3,2)]:[--lr-offset:calc(mod(var(--lr-position,0)_-_var(--lens-reel-active,0)_+_var(--lr-span)/2,var(--lr-span))_-_var(--lr-span)/2)] [--lr-shift:calc(var(--lr-offset)*(100%_+_var(--lens-reel-gap,16px)))] supports-[scale:mod(3,2)]:translate-x-(--lr-shift) supports-[scale:mod(3,2)]:opacity-[clamp(0,var(--lr-span)/2_-_abs(var(--lr-offset)),1)]',
        'group-data-[orientation=vertical]/lens-reel:supports-[scale:mod(3,2)]:translate-x-0 group-data-[orientation=vertical]/lens-reel:supports-[scale:mod(3,2)]:translate-y-(--lr-shift)',
        'not-supports-[scale:mod(3,2)]:flex-none not-supports-[scale:mod(3,2)]:snap-center',
        ctx.mode === 'step' && !isActive && 'cursor-pointer',
        className,
    )}
>
    {@render children()}
</svelte:element>
