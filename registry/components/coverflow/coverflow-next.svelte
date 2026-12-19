<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getCoverflowContext } from './context.js';
    import {
        coverflowControl,
        type CoverflowControlProps,
    } from './coverflow-previous.svelte';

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
        aria-label="Next card"
        data-tlxk="coverflow-next"
        disabled={!ctx.loop && !ctx.canNext()}
        onclick={() => ctx.next()}
        {...restProps}
        class={cn(coverflowControl({ side: 'next' }), className)}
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
