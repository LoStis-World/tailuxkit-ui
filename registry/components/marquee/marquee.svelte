<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { MarqueeProps } from './index.js';

    let {
        ref = $bindable(null),
        as = 'div',
        children,
        direction = 'forwards',
        duration = '60s',
        gap = '1rem',
        pauseOnHover = false,
        playing = true,
        pauseButton = false,
        pauseLabel = 'Pause animation',
        class: className,
        ...restProps
    }: MarqueeProps = $props();
</script>

{#snippet items(hidden: boolean)}
    <div
        data-marquee-items={hidden ? undefined : ''}
        aria-hidden={hidden ? 'true' : undefined}
        inert={hidden}
        class={cn(
            'flex min-w-full shrink-0 items-center justify-around gap-(--marquee-gap) [--marquee-shift:calc(-100%-var(--marquee-gap))] [animation-play-state:inherit]',
            direction === 'backwards'
                ? 'animate-marquee-backwards'
                : 'animate-marquee-forwards',
        )}
    >
        {@render children()}
    </div>
{/snippet}

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="marquee"
    class={cn('group relative block w-full min-w-0 overflow-hidden', className)}
    {...restProps}
>
    <div
        class={cn(
            'flex gap-(--marquee-gap) motion-reduce:paused group-has-[[data-marquee-items]:focus-within]:paused group-has-[[data-marquee-pause]:checked]:paused',
            pauseOnHover && 'group-hover:paused',
        )}
        style:--marquee-duration={duration}
        style:animation-play-state={playing ? undefined : 'paused'}
        style:--marquee-gap={gap}
    >
        {@render items(false)}
        {@render items(true)}
    </div>
    {#if pauseButton}
        <label
            class="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background has-focus-visible:ring-2 has-focus-visible:ring-ring motion-reduce:hidden [&_svg]:size-4"
        >
            <input
                type="checkbox"
                data-marquee-pause
                aria-label={pauseLabel}
                class="peer sr-only"
            />
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                class="peer-checked:hidden"
            >
                <path
                    d="M8 5v14M16 5v14"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                />
            </svg>
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                class="hidden peer-checked:block"
            >
                <path
                    d="M8 5.5v13l10.5-6.5z"
                    fill="currentColor"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linejoin="round"
                />
            </svg>
        </label>
    {/if}
</svelte:element>
