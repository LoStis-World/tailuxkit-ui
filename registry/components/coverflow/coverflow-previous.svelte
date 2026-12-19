<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import { tv } from 'tailwind-variants';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CoverflowControlProps = WithElementRef<
        HTMLButtonAttributes,
        HTMLButtonElement
    > & {
        children?: Snippet;
    };

    export const coverflowControl = tv({
        base: 'absolute top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full border bg-background/80 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4',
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
    import { getCoverflowContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: CoverflowControlProps = $props();

    const ctx = getCoverflowContext();
</script>

{#if ctx.mode === 'step'}
    <button
        bind:this={ref}
        type="button"
        aria-label="Previous card"
        data-tlxk="coverflow-previous"
        disabled={!ctx.loop && !ctx.canPrev()}
        onclick={() => ctx.prev()}
        {...restProps}
        class={cn(coverflowControl({ side: 'prev' }), className)}
    >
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
