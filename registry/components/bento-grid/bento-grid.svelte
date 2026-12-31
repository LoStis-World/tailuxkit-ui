<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { tv } from 'tailwind-variants';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BentoGridLayout =
        | 'uniform'
        | 'features'
        | 'zigzag'
        | 'spotlight'
        | 'stats'
        | 'portfolio'
        | 'showcase'
        | 'mosaic';

    export type BentoGridProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        layout?: BentoGridLayout;
        columns?: number;
        mirror?: boolean;
        gap?: string;
        rowHeight?: string;
        gridClass?: string;
        children: Snippet;
    };

    const bentoGrid = tv({
        base: 'grid grid-flow-row-dense auto-rows-[minmax(var(--bento-row-height,var(--bento-row,10rem)),auto)] grid-cols-1 gap-(--bento-gap) [--bento-gap:1rem] data-mirror:[direction:rtl] data-mirror:*:[direction:ltr] @min-[24rem]:grid-cols-[repeat(var(--bento-cols-md,2),minmax(0,1fr))] @min-[34rem]:grid-cols-[repeat(var(--bento-cols,3),minmax(0,1fr))]',
        variants: {
            layout: {
                custom: '',
                uniform: ['[--bento-cols:3]'],
                features: [
                    '[--bento-cols:12]',
                    '@min-[24rem]:[:where(&>:nth-child(5n+5))]:col-span-2',
                    '@min-[34rem]:[:where(&>:nth-child(5n+1))]:col-span-4 @min-[34rem]:[:where(&>:nth-child(5n+2))]:col-span-5 @min-[34rem]:[:where(&>:nth-child(5n+4))]:col-span-5 @min-[34rem]:[:where(&>:nth-child(5n+3))]:col-span-3 @min-[34rem]:[:where(&>:nth-child(5n+5))]:col-span-7',
                ],
                zigzag: [
                    '[--bento-cols:4]',
                    '@min-[24rem]:[:where(&>:nth-child(6n+1))]:col-span-2 @min-[24rem]:[:where(&>:nth-child(6n+6))]:col-span-2',
                ],
                spotlight: [
                    '[--bento-cols:4]',
                    '@min-[24rem]:[:where(&>:nth-child(5n+1))]:col-span-2',
                    '@min-[34rem]:[:where(&>:nth-child(5n+1))]:row-span-2',
                ],
                stats: [
                    '[--bento-cols-md:6] [--bento-cols:6] [--bento-row:7rem]',
                    '@min-[24rem]:[:where(&>:nth-child(5n+1))]:col-span-2 @min-[24rem]:[:where(&>:nth-child(5n+2))]:col-span-2 @min-[24rem]:[:where(&>:nth-child(5n+3))]:col-span-2 @min-[24rem]:[:where(&>:nth-child(5n+4))]:col-span-6 @min-[24rem]:[:where(&>:nth-child(5n+5))]:col-span-6',
                    '@min-[34rem]:[:where(&>:nth-child(5n+4))]:col-span-3 @min-[34rem]:[:where(&>:nth-child(5n+5))]:col-span-3',
                ],
                portfolio: [
                    '[--bento-cols-md:6] [--bento-cols:12] [--bento-row:8rem]',
                    '@min-[24rem]:[:where(&>:nth-child(-n+3))]:col-span-2 @min-[24rem]:[:where(&>:nth-child(4))]:col-span-6 @min-[24rem]:[:where(&>:nth-child(5))]:col-span-6 @min-[24rem]:[:where(&>:nth-child(n+6))]:col-span-3',
                    '@min-[34rem]:[:where(&>:nth-child(1))]:[grid-area:1/1/2/3] @min-[34rem]:[:where(&>:nth-child(2))]:[grid-area:1/3/2/5] @min-[34rem]:[:where(&>:nth-child(3))]:[grid-area:1/5/2/7] @min-[34rem]:[:where(&>:nth-child(4))]:[grid-area:2/1/4/7] @min-[34rem]:[:where(&>:nth-child(5))]:[grid-area:4/1/5/7] @min-[34rem]:[:where(&>:nth-child(6))]:[grid-area:1/7/4/10] @min-[34rem]:[:where(&>:nth-child(7))]:[grid-area:1/10/4/13] @min-[34rem]:[:where(&>:nth-child(8))]:[grid-area:4/7/5/10] @min-[34rem]:[:where(&>:nth-child(9))]:[grid-area:4/10/5/13] @min-[34rem]:[:where(&>:nth-child(n+10))]:col-span-4',
                ],
                showcase: [
                    '[--bento-cols:12]',
                    '@min-[24rem]:[:where(&>:nth-child(6n+3))]:col-span-2 @min-[24rem]:[:where(&>:nth-child(6n+6))]:col-span-2',
                    '@min-[34rem]:[:where(&>:nth-child(6n+1))]:col-span-3 @min-[34rem]:[:where(&>:nth-child(6n+5))]:col-span-3 @min-[34rem]:[:where(&>:nth-child(6n+2))]:col-span-5 @min-[34rem]:[:where(&>:nth-child(6n+4))]:col-span-5 @min-[34rem]:[:where(&>:nth-child(6n+3))]:col-span-4 @min-[34rem]:[:where(&>:nth-child(6n+3))]:row-span-3 @min-[34rem]:[:where(&>:nth-child(6n+6))]:col-span-8',
                ],
                mosaic: [
                    '[--bento-cols:12]',
                    '@min-[24rem]:[:where(&>:nth-child(7n+1))]:col-span-2 @min-[24rem]:[:where(&>:nth-child(7n+6))]:col-span-2 @min-[24rem]:[:where(&>:nth-child(7n+7))]:col-span-2',
                    '@min-[34rem]:[:where(&>:nth-child(7n+3))]:col-span-3 @min-[34rem]:[:where(&>:nth-child(7n+4))]:col-span-3 @min-[34rem]:[:where(&>:nth-child(7n+2))]:col-span-5 @min-[34rem]:[:where(&>:nth-child(7n+5))]:col-span-5 @min-[34rem]:[:where(&>:nth-child(7n+1))]:col-span-4 @min-[34rem]:[:where(&>:nth-child(7n+1))]:row-span-2 @min-[34rem]:[:where(&>:nth-child(7n+6))]:col-span-4 @min-[34rem]:[:where(&>:nth-child(7n+7))]:col-span-8',
                ],
            },
        },
    });
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        layout = 'uniform',
        columns,
        mirror = false,
        gap,
        rowHeight,
        class: className,
        gridClass,
        children,
        ...restProps
    }: BentoGridProps = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="bento-grid"
    class={cn('@container w-full', className)}
    {...restProps}
>
    <div
        class={cn(
            bentoGrid({ layout: columns ? 'custom' : layout }),
            gridClass,
        )}
        data-layout={columns ? 'custom' : layout}
        data-mirror={mirror || undefined}
        style:--bento-cols={columns}
        style:--bento-gap={gap}
        style:--bento-row-height={rowHeight}
    >
        {@render children()}
    </div>
</div>
