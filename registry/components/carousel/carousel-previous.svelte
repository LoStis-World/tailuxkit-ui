<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import { tv } from 'tailwind-variants';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CarouselControlChild = {
        props: Record<string, unknown> & { class: string };
        disabled: boolean;
    };

    export type CarouselControlProps = WithElementRef<
        HTMLButtonAttributes,
        HTMLButtonElement
    > & {
        child?: Snippet<[CarouselControlChild]>;
        children?: Snippet;
    };

    export const carouselControl = tv({
        base: 'absolute top-1/2 z-1 grid size-9 -translate-y-1/2 place-items-center rounded-full border bg-background/80 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4',
        variants: {
            side: {
                prev: 'left-3',
                next: 'right-3',
            },
        },
    });
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getCarouselContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        child,
        children,
        ...restProps
    }: CarouselControlProps = $props();

    const ctx = getCarouselContext();
    const disabled = $derived(!ctx.loop && !ctx.canPrev());

    const shared = $derived({
        ...restProps,
        type: 'button' as const,
        'aria-label': 'Previous slide',
        'data-tlxk': 'carousel-previous',
        disabled,
        onclick: () => ctx.prev(),
        class: cn(
            carouselControl({ side: 'prev' }),
            ctx.controls === 'hover' &&
                'opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100',
            className,
        ),
    });
</script>

{#if child}
    {@render child({ props: shared, disabled })}
{:else}
    <button bind:this={ref} {...shared}>
        {#if children}
            {@render children()}
        {:else}
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                    d="m14 6-6 6 6 6"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        {/if}
    </button>
{/if}
