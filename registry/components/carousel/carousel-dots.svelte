<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CarouselDotsProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    >;
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getCarouselContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        ...restProps
    }: CarouselDotsProps = $props();

    const ctx = getCarouselContext();
</script>

<div
    bind:this={ref}
    role="group"
    aria-label="Choose slide"
    data-tlxk="carousel-dots"
    {...restProps}
    class={cn('flex items-center justify-center gap-2', className)}
>
    {#each Array.from({ length: ctx.count() }) as _, i (i)}
        {const current = $derived(ctx.active() === i)}
        <button
            type="button"
            aria-label="Go to slide {i + 1}"
            aria-current={current ? 'true' : undefined}
            data-active={current ? '' : undefined}
            onclick={() => ctx.goto(i)}
            class="h-2 w-2 rounded-full bg-foreground/25 transition-[width,background-color] duration-300 hover:bg-foreground/40 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none data-active:w-5 data-active:bg-primary"
        ></button>
    {/each}
</div>
