<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getLensReelContext } from './context.js';
    import {
        lensReelControl,
        type LensReelControlProps,
    } from './lens-reel-previous.svelte';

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
        aria-label="Next card"
        data-tlxk="lens-reel-next"
        disabled={!ctx.loop && !ctx.canNext()}
        onclick={() => ctx.next()}
        {...restProps}
        class={cn(lensReelControl({ side: 'next' }), className)}
    >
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
