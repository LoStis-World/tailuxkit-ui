<script lang="ts" module>
    import type { HTMLInputAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type RangeSliderProps = WithElementRef<
        Omit<
            HTMLInputAttributes,
            'children' | 'type' | 'value' | 'min' | 'max' | 'step'
        >,
        HTMLInputElement
    > & {
        label: string;
        value?: number;
        min?: number;
        max?: number;
        step?: number | 'any';
        format?: (value: number) => string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        label,
        min = 0,
        max = 100,
        step = 1,
        value = $bindable(min),
        format = String,
        id = uid,
        class: className,
        ...restProps
    }: RangeSliderProps = $props();

    const text = $derived(format(value));
</script>

<div
    data-tlxk="range-slider"
    style:--at={Math.min(1, Math.max(0, (value - min) / (max - min || 1)))}
    class={cn(
        'relative grid h-12 w-full overflow-clip rounded-lg bg-muted text-sm inset-ring inset-ring-input font-medium [--edge:calc((1-var(--at))*(100%-var(--grip)))] [--grip:1rem] [--line:linear-gradient(var(--primary-foreground)_0_0)] *:col-start-1 *:row-start-1 has-focus-visible:ring-3 has-focus-visible:ring-ring/50 has-disabled:opacity-50',
        className,
    )}
>
    <input
        bind:this={ref}
        bind:value
        type="range"
        {id}
        {min}
        {max}
        {step}
        aria-valuetext={text}
        {...restProps}
        class={cn(
            'size-full cursor-ew-resize appearance-none overflow-hidden bg-transparent outline-none disabled:cursor-not-allowed [&::-moz-range-progress]:h-full [&::-moz-range-progress]:bg-primary [&::-moz-range-thumb]:h-full [&::-moz-range-thumb]:w-(--grip) [&::-moz-range-thumb]:rounded-none [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-primary [&::-moz-range-thumb]:bg-(image:--line) [&::-moz-range-thumb]:bg-size-[2px_1rem] [&::-moz-range-thumb]:bg-center [&::-moz-range-thumb]:bg-no-repeat forced-colors:[&::-moz-range-thumb]:bg-[Highlight] [&::-webkit-slider-runnable-track]:h-full [&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-(--grip) [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:bg-(image:--line) [&::-webkit-slider-thumb]:bg-size-[2px_1rem] [&::-webkit-slider-thumb]:bg-center [&::-webkit-slider-thumb]:bg-no-repeat [&::-webkit-slider-thumb]:shadow-[-100vw_0_0_100vw_var(--primary)] forced-colors:[&::-webkit-slider-thumb]:bg-[Highlight]',
        )}
    />
    <div
        class="pointer-events-none flex items-center justify-between gap-4 px-6 [clip-path:inset(0_0_0_calc(100%-var(--edge)))]"
    >
        <label for={id} class="truncate">{label}</label>
        <span aria-hidden="true" class="tabular-nums">{text}</span>
    </div>
    <div
        aria-hidden="true"
        class="pointer-events-none flex items-center justify-between gap-4 px-6 text-primary-foreground [clip-path:inset(0_var(--edge)_0_0)]"
    >
        <span class="truncate">{label}</span>
        <span class="tabular-nums">{text}</span>
    </div>
</div>
