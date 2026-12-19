<script lang="ts">
    import { onDestroy } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { getWiperPanelsContext } from './context.js';
    import type { WiperPanelsPanelProps } from './index.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: WiperPanelsPanelProps = $props();

    const ctx = getWiperPanelsContext();
    const id = Symbol();

    onDestroy(ctx.register(id));

    const state = $derived(ctx.state(id));
</script>

<div
    bind:this={ref}
    data-tlxk="wiper-panels-panel"
    data-state={state}
    style:--wiper-index={ctx.index(id)}
    inert={state !== 'active'}
    {...restProps}
    class={cn(
        'min-w-0 [grid-area:1/1] [--wiper:0deg] data-[state=active]:z-10 data-[state=active]:[--wiper:180deg] data-[state=leaving]:z-20 motion-safe:transition-[--wiper] motion-safe:delay-(--wiper-duration) motion-safe:duration-0 motion-safe:ease-[cubic-bezier(0.65,0,0.35,1)] motion-safe:data-[state=active]:delay-0 motion-safe:data-[state=active]:duration-(--wiper-duration) motion-safe:group-data-[direction=back]/wiper:data-[state=active]:duration-0 motion-safe:data-[state=leaving]:delay-0 motion-safe:data-[state=leaving]:duration-(--wiper-duration)',
        'group-data-[pivot=top]/wiper:[mask-image:conic-gradient(from_90deg_at_50%_0,#000_var(--wiper),transparent_0)]',
        'group-data-[pivot=bottom]/wiper:[mask-image:conic-gradient(from_-90deg_at_50%_100%,#000_var(--wiper),transparent_0)]',
        className,
    )}
>
    {@render children?.()}
</div>
