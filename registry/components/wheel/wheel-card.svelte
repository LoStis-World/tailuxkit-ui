<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type WheelCardProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        as?: 'div' | 'article' | 'figure' | 'li' | 'a';
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getWheelContext } from './context.js';

    let {
        ref = $bindable(null),
        as = 'div',
        class: className,
        children,
        ...restProps
    }: WheelCardProps = $props();

    const index = getWheelContext().claimIndex();
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="wheel-card"
    style:--wheel-index={index}
    {...restProps}
    class={cn(
        'self-stretch col-start-1 row-start-1 origin-[50%_var(--wheel-r)] translate-y-[calc(50%-var(--wheel-r))] rotate-(--wheel-angle) [--wheel-angle:calc(1turn/var(--sibling-count,var(--wheel-count,1))*(var(--sibling-index,var(--wheel-index,0)_+_1)_-_1))] supports-[order:sibling-index()]:[--wheel-angle:calc(1turn/sibling-count()*(sibling-index()_-_1))]',
        className,
    )}
>
    {@render children()}
</svelte:element>
