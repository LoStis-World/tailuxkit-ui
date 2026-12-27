<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';
    import { getParallaxContext } from './context.js';

    let {
        ref = $bindable(null),
        as = 'div',
        depth = 0.3,
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLElement>> & {
        as?: 'div' | 'figure' | 'li';
        depth?: number;
        children?: Snippet;
    } = $props();

    const ctx = getParallaxContext();

    const pointerTransform = $derived.by(() => {
        const p = ctx?.pointer;

        if (!p) {
            return undefined;
        }

        const dx = (p.x - 0.5) * depth * (ctx?.range ?? 120);
        const dy = (p.y - 0.5) * depth * (ctx?.range ?? 120);

        return `translate(${-dx}px, ${-dy}px)`;
    });
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="parallax-layer"
    {...restProps}
    style:--parallax-depth={depth}
    style:transform={pointerTransform}
    style:will-change={pointerTransform ? 'transform' : undefined}
    class={cn(
        ctx?.mode === 'scroll' && 'parallax-layer',
        ctx?.mode === 'mouse' &&
            'transition-transform duration-250 ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))]',
        className,
    )}
>
    {@render children?.()}
</svelte:element>
