<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CarouselItemProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        as?: 'div' | 'li' | 'figure';
        basis?: string;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { onDestroy } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { getCarouselContext } from './context.js';

    let {
        ref = $bindable(null),
        as = 'div',
        basis,
        class: className,
        children,
        ...restProps
    }: CarouselItemProps = $props();

    const ctx = getCarouselContext();
    const id = ctx.register();

    onDestroy(() => ctx.unregister(id));
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="carousel-item"
    role="group"
    aria-roledescription="slide"
    aria-label="{ctx.position(id) + 1} of {ctx.count()}"
    style:flex-basis={basis}
    {...restProps}
    class={cn(
        'min-w-0 shrink-0 grow-0 [scroll-snap-align:var(--carousel-align,start)] data-clone:[scroll-snap-align:none]',
        className,
    )}
>
    {@render children()}
</svelte:element>
