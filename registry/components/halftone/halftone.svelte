<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { HTMLAttributes } from 'svelte/elements';

    let {
        ref = $bindable(null),
        fill,
        background,
        cell,
        size,
        core,
        angle,
        from,
        to,
        origin,
        shape = 'dots',
        ramp = 'linear',
        animate = false,
        duration,
        class: className,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        fill?: string;
        background?: string;
        cell?: string;
        size?: string;
        core?: string;
        angle?: string;
        from?: string;
        to?: string;
        origin?: string;
        shape?: 'dots' | 'lines';
        ramp?: 'linear' | 'radial' | 'none';
        animate?: boolean;
        duration?: string;
    } = $props();
</script>

<div
    bind:this={ref}
    aria-hidden="true"
    data-tlxk="halftone"
    {...restProps}
    style:--ht-fill={fill}
    style:--ht-bg={background}
    style:--ht-cell={cell}
    style:--ht-size={size}
    style:--ht-core={core}
    style:--ht-angle={angle}
    style:--ht-from={from}
    style:--ht-to={to}
    style:--ht-origin={origin}
    style:--ht-duration={duration}
    class={cn(
        'halftone pointer-events-none absolute inset-0 -z-1',
        shape === 'lines' && 'halftone-lines',
        ramp === 'radial' && 'halftone-radial',
        ramp === 'none' && 'halftone-flat',
        animate && 'halftone-drift',
        className,
    )}
></div>
