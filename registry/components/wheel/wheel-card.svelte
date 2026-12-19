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
    class={cn('wheel-card', className)}
>
    {@render children()}
</svelte:element>
