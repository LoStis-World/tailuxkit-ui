<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TiltCardLayerProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        depth?: number;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        depth = 40,
        class: className,
        children,
        ...restProps
    }: TiltCardLayerProps = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="tilt-card-layer"
    style:--tilt-depth="{depth}px"
    {...restProps}
    class={cn(
        'transform-3d [transform:translate3d(0,0,calc(var(--tilt-lift,0)*var(--tilt-depth,40px)))] transition-transform duration-300 ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
        className,
    )}
>
    {@render children()}
</div>
