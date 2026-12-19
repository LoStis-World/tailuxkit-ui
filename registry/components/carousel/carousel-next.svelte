<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getCarouselContext } from './context.js';
    import {
        carouselControl,
        type CarouselControlProps,
    } from './carousel-previous.svelte';

    let {
        ref = $bindable(null),
        class: className,
        child,
        children,
        ...restProps
    }: CarouselControlProps = $props();

    const ctx = getCarouselContext();
    const disabled = $derived(!ctx.loop && !ctx.canNext());

    const shared = $derived({
        ...restProps,
        type: 'button' as const,
        'aria-label': 'Next slide',
        'data-tlxk': 'carousel-next',
        disabled,
        onclick: () => ctx.next(),
        class: cn(
            carouselControl({ side: 'next' }),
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
                    d="m10 6 6 6-6 6"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
        {/if}
    </button>
{/if}
