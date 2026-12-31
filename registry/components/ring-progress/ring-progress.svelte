<script lang="ts" module>
    import { tv } from 'tailwind-variants';
    import type { VariantProps } from 'tailwind-variants';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef, WithoutChildren } from '@/lib/utils.js';

    export const ringProgress = tv({
        base: 'inline-grid',
        variants: {
            variant: {
                plain: '',
                glow: '**:data-[tlxk=ring-progress-arc]:drop-shadow-[0_0_6px_var(--ring-progress-color,currentColor)]',
                dashed: '**:data-[tlxk=ring-progress-track]:[stroke-dasharray:2_3]',
            },
        },
        defaultVariants: { variant: 'plain' },
    });

    export type RingProgressVariant = VariantProps<
        typeof ringProgress
    >['variant'];
    export type RingProgressTrigger = 'value' | 'scroll' | 'in-view';

    const TRIGGER_CLASS: Record<RingProgressTrigger, string> = {
        value: '[stroke-dashoffset:var(--ring-progress-offset,0)] transition-[stroke-dashoffset] duration-600 ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
        scroll: 'ring-progress-scroll',
        'in-view': 'ring-progress-in-view',
    };
</script>

<script lang="ts">
    let {
        ref = $bindable(null),
        value = 0,
        max = 100,
        size = 120,
        thickness = 8,
        color = 'var(--primary)',
        trackColor = 'var(--muted)',
        cap = 'round',
        gap = 0,
        trigger = 'value',
        variant = 'plain',
        class: className,
        children,
        ...restProps
    }: WithoutChildren<WithElementRef<HTMLAttributes<HTMLDivElement>>> & {
        value?: number;
        max?: number;
        size?: number;
        thickness?: number;
        color?: string;
        trackColor?: string;
        cap?: 'round' | 'butt';
        gap?: number;
        trigger?: RingProgressTrigger;
        variant?: RingProgressVariant;
        children?: Snippet<[{ value: number; max: number }]>;
    } = $props();

    const radius = $derived((size - thickness) / 2);
    const circumference = $derived(2 * Math.PI * radius);
    const decorative = $derived(trigger === 'scroll');
    const opening = $derived(Math.max(0, Math.min(350, gap)));
    const length = $derived(circumference * (1 - opening / 360));
    const track = $derived.by(() => {
        const sweep = ((360 - opening) * Math.PI) / 180;
        const x = size / 2 + radius * Math.cos(sweep);
        const y = size / 2 + radius * Math.sin(sweep);

        return `M${size / 2 + radius} ${size / 2}A${radius} ${radius} 0 ${opening < 180 ? 1 : 0} 1 ${x.toFixed(3)} ${y.toFixed(3)}`;
    });

    const clamped = $derived(Math.max(0, Math.min(max, value)));
    const offset = $derived(max > 0 ? length * (1 - clamped / max) : length);
</script>

<div
    bind:this={ref}
    data-tlxk="ring-progress"
    role={decorative ? undefined : 'progressbar'}
    aria-hidden={decorative ? 'true' : undefined}
    aria-valuenow={decorative ? undefined : clamped}
    aria-valuemin={decorative ? undefined : 0}
    aria-valuemax={decorative ? undefined : max}
    {...restProps}
    style:--ring-progress-color={color}
    style:--ring-progress-track={trackColor}
    style:--ring-progress-circ={length}
    style:--ring-progress-offset={offset}
    class={cn(ringProgress({ variant }), className)}
>
    <svg
        width={size}
        height={size}
        viewBox="0 0 {size} {size}"
        fill="none"
        aria-hidden="true"
        style:rotate="{opening ? 90 + opening / 2 : -90}deg"
        class="overflow-visible col-start-1 row-start-1"
    >
        {#if opening}
            <path
                data-tlxk="ring-progress-track"
                d={track}
                stroke="var(--ring-progress-track)"
                stroke-width={thickness}
                stroke-linecap={variant === 'dashed' ? 'butt' : cap}
            />
        {:else}
            <circle
                data-tlxk="ring-progress-track"
                cx={size / 2}
                cy={size / 2}
                r={radius}
                stroke="var(--ring-progress-track)"
                stroke-width={thickness}
            />
        {/if}
        <circle
            data-tlxk="ring-progress-arc"
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="var(--ring-progress-color)"
            stroke-width={thickness}
            stroke-linecap={cap}
            stroke-dasharray="{length} {circumference}"
            style:animation-timeline={decorative
                ? 'scroll(root block)'
                : undefined}
            class={TRIGGER_CLASS[trigger]}
        />
    </svg>

    {#if children}
        <div class="grid place-items-center col-start-1 row-start-1">
            {@render children({ value: clamped, max })}
        </div>
    {/if}
</div>
