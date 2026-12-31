<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import { tv } from 'tailwind-variants';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LensReelControlProps = WithElementRef<
        HTMLButtonAttributes,
        HTMLButtonElement
    > & {
        children?: Snippet;
    };

    export const lensReelControl = tv({
        base: 'not-supports-[scale:mod(3,2)]:hidden absolute z-20 grid size-9 place-items-center rounded-full border bg-background/80 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 group-data-[orientation=vertical]/lens-reel:left-1/2 group-data-[orientation=vertical]/lens-reel:-translate-x-1/2 group-data-[orientation=vertical]/lens-reel:[&_svg]:rotate-90 [&_svg]:size-4',
        variants: {
            side: {
                prev: 'top-1/2 left-3 -translate-y-1/2 group-data-[orientation=vertical]/lens-reel:top-3 group-data-[orientation=vertical]/lens-reel:translate-y-0',
                next: 'top-1/2 right-3 -translate-y-1/2 group-data-[orientation=vertical]/lens-reel:top-auto group-data-[orientation=vertical]/lens-reel:right-auto group-data-[orientation=vertical]/lens-reel:bottom-3 group-data-[orientation=vertical]/lens-reel:translate-y-0',
            },
        },
    });
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getLensReelContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: LensReelControlProps = $props();

    const ctx = getLensReelContext();
</script>

{#if ctx.mode === 'step'}
    <button
        bind:this={ref}
        type="button"
        aria-label="Previous card"
        data-tlxk="lens-reel-previous"
        disabled={!ctx.loop && !ctx.canPrev()}
        onclick={() => ctx.prev()}
        {...restProps}
        class={cn(lensReelControl({ side: 'prev' }), className)}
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
