<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StickyStackItemProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        as?: 'div' | 'article' | 'li';
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getStickyStackContext } from './context.js';

    const ctx = getStickyStackContext();
    const position = ctx.claimIndex();

    let {
        ref = $bindable(null),
        as = 'div',
        class: className,
        children,
        ...restProps
    }: StickyStackItemProps = $props();

    const stickyTop = `calc(${ctx.top} + ${ctx.offset} * ${position})`;
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="sticky-stack-item"
    style:top={stickyTop}
    style:--ss-i={position}
    {...restProps}
    class={cn('sticky origin-top', className)}
>
    {@render children()}
</svelte:element>
