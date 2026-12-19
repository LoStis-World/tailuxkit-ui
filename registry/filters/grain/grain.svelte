<script lang="ts" module>
    import { tv } from 'tailwind-variants';
    import type { VariantProps } from 'tailwind-variants';

    export const grain = tv({
        base: 'absolute -inset-6 block h-[calc(100%+3rem)] w-[calc(100%+3rem)]',
        variants: {
            blend: {
                overlay: 'mix-blend-overlay',
                'soft-light': 'mix-blend-soft-light',
                multiply: 'mix-blend-multiply',
                screen: 'mix-blend-screen',
                'plus-lighter': 'mix-blend-plus-lighter',
            },
        },
        defaultVariants: { blend: 'overlay' },
    });

    export type GrainBlend = VariantProps<typeof grain>['blend'];
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { HTMLAttributes } from 'svelte/elements';

    let {
        ref = $bindable(null),
        id = 'grain',
        frequency = 0.8,
        contrast = 1.8,
        color = 'currentColor',
        opacity = 0.18,
        blend = 'overlay',
        flicker = false,
        class: className,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        id?: string;
        frequency?: number;
        contrast?: number;
        color?: string;
        opacity?: number;
        blend?: GrainBlend;
        flicker?: boolean;
    } = $props();

    // svelte-ignore state_referenced_locally
    const intercept = -(contrast - 1) / 2;
</script>

<div
    bind:this={ref}
    aria-hidden="true"
    data-tlxk="grain"
    {...restProps}
    class={cn('pointer-events-none absolute inset-0 overflow-clip', className)}
>
    <svg style:opacity class={cn(grain({ blend }), flicker && 'grain-flicker')}>
        <filter {id}>
            <feTurbulence
                type="fractalNoise"
                baseFrequency={frequency}
                numOctaves="2"
                stitchTiles="stitch"
                result="noise"
            />
            <feComponentTransfer in="noise" result="alpha">
                <feFuncA type="linear" slope={contrast} {intercept} />
            </feComponentTransfer>
            <feFlood flood-color={color} result="flood" />
            <feComposite in="flood" in2="alpha" operator="in" />
        </filter>
        <rect width="100%" height="100%" filter="url(#{id})" />
    </svg>
</div>
