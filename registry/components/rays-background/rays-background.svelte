<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { HTMLAttributes } from 'svelte/elements';

    let {
        ref = $bindable(null),
        from,
        via,
        to,
        streak,
        shade,
        angle,
        pitch,
        animate = false,
        class: className,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        from?: string;
        via?: string;
        to?: string;
        streak?: string;
        shade?: string;
        angle?: string;
        pitch?: string;
        animate?: boolean;
    } = $props();
</script>

<div
    bind:this={ref}
    aria-hidden="true"
    data-tlxk="rays-background"
    {...restProps}
    style:--rays-from={from}
    style:--rays-via={via}
    style:--rays-to={to}
    style:--rays-streak={streak}
    style:--rays-shade={shade}
    style:--rays-angle={angle}
    style:--rays-pitch={pitch}
    class={cn(
        'rays pointer-events-none absolute inset-0 -z-1',
        animate && 'rays-drift',
        className,
    )}
></div>
