<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type OrbitingCirclesProps = WithElementRef<
        Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
        HTMLDivElement
    > & {
        pauseButton?: boolean;
        pauseLabel?: string;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        pauseButton = false,
        pauseLabel = 'Pause animation',
        class: className,
        children,
        ...restProps
    }: OrbitingCirclesProps = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="orbiting-circles"
    {...restProps}
    class={cn(
        'relative grid place-items-center overflow-clip p-6 *:col-start-1 *:row-start-1 hover:[--orbit-play:paused] has-[[data-orbit-pause]:checked]:[--orbit-play:paused]',
        className,
    )}
>
    {@render children()}
    {#if pauseButton}
        <label
            class="absolute right-2 bottom-2 z-20 grid size-8 cursor-pointer place-items-center rounded-full border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background has-focus-visible:ring-2 has-focus-visible:ring-ring motion-reduce:hidden [&_svg]:size-4"
        >
            <input
                type="checkbox"
                data-orbit-pause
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
</div>
