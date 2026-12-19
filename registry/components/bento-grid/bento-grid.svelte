<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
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
    class={cn('w-full', className)}
    {...restProps}
>
    <div
        class={cn('bento-grid', gridClass)}
        data-layout={columns ? 'custom' : layout}
        data-mirror={mirror || undefined}
        style:--bento-cols={columns}
        style:--bento-gap={gap}
        style:--bento-row-height={rowHeight}
    >
        {@render children()}
    </div>
</div>
