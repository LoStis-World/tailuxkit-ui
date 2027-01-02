<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CompareSliderProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        value?: number;
        orientation?: 'horizontal' | 'vertical';
        edge?: 'straight' | 'wave';
        label?: string;
        beforeLabel?: string;
        afterLabel?: string;
        before: Snippet;
        after: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        value = $bindable(50),
        orientation = 'horizontal',
        edge = 'straight',
        label = 'Compare before and after',
        beforeLabel = 'Before',
        afterLabel = 'After',
        before,
        after,
        class: className,
        ...restProps
    }: CompareSliderProps = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="compare-slider"
    data-orientation={orientation}
    data-edge={edge}
    style:--compare="{value}%"
    {...restProps}
    class={cn(
        'group/compare relative isolate aspect-video overflow-clip rounded-[calc(var(--radius)*1.5)] bg-muted select-none',
        className,
    )}
>
    <div
        data-tlxk="compare-slider-after"
        class="absolute inset-0 isolate before:absolute before:inset-0 before:z-1 before:hidden before:bg-black/25 after:absolute after:inset-0 after:z-1 after:hidden after:bg-white *:size-full *:object-cover [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
    >
        {@render after()}
    </div>
    <div
        data-tlxk="compare-slider-before"
        class="absolute inset-0 [clip-path:inset(0_calc(100%-var(--compare))_0_0)] *:size-full *:object-cover group-data-[orientation=vertical]/compare:[clip-path:inset(0_0_calc(100%-var(--compare))_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
    >
        {@render before()}
    </div>

    <input
        type="range"
        min="0"
        max="100"
        step="any"
        bind:value
        aria-label={label}
        aria-orientation={orientation}
        aria-valuetext="{Math.round(value)}% {beforeLabel}, {100 -
            Math.round(value)}% {afterLabel}"
        class="peer absolute inset-0 z-10 size-full cursor-ew-resize appearance-none opacity-0 group-data-[orientation=vertical]/compare:cursor-ns-resize group-data-[orientation=vertical]/compare:[writing-mode:vertical-lr]"
    />

    <div
        data-tlxk="compare-slider-handle"
        aria-hidden="true"
        class="pointer-events-none absolute inset-y-0 left-(--compare) z-20 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_0_1px_oklch(0_0_0/0.15)] peer-focus-visible:*:ring-4 group-data-[orientation=vertical]/compare:inset-x-0 group-data-[orientation=vertical]/compare:top-(--compare) group-data-[orientation=vertical]/compare:bottom-auto group-data-[orientation=vertical]/compare:h-0.5 group-data-[orientation=vertical]/compare:w-auto group-data-[orientation=vertical]/compare:translate-x-0 group-data-[orientation=vertical]/compare:-translate-y-1/2"
    >
        <span
            class="absolute top-1/2 left-1/2 grid size-10 -translate-1/2 place-items-center rounded-full bg-white text-black shadow-lg ring-ring/60"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-5 group-data-[orientation=vertical]/compare:rotate-90"
            >
                <path d="M9 6 3 12l6 6M15 6l6 6-6 6" />
            </svg>
        </span>
    </div>

    <span
        aria-hidden="true"
        class="pointer-events-none absolute top-3 left-3 z-20 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white"
    >
        {beforeLabel}
    </span>
    <span
        aria-hidden="true"
        class="pointer-events-none absolute top-3 right-3 z-20 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white group-data-[orientation=vertical]/compare:inset-auto group-data-[orientation=vertical]/compare:bottom-3 group-data-[orientation=vertical]/compare:left-3"
    >
        {afterLabel}
    </span>
</div>
