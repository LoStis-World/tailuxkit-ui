<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';
    import { getRelativePointer } from '@/lib/get-relative-pointer.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        color = 'var(--primary)',
        size = 700,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        color?: string;
        size?: number;
    } = $props();

    let lit = $state(false);

    function moveLights(
        event: PointerEvent & { currentTarget: HTMLDivElement },
    ) {
        const lights = [
            event.currentTarget,
            ...event.currentTarget.querySelectorAll<HTMLElement>(
                '[data-tlxk="spotlight-card-light"]',
            ),
        ];
        const points = lights.map((light) => getRelativePointer(event, light));

        lights.forEach((light, index) => {
            light.style.setProperty('--spot-x', `${points[index].x}px`);
            light.style.setProperty('--spot-y', `${points[index].y}px`);
        });
        lit = true;
    }
</script>

<div
    bind:this={ref}
    data-tlxk="spotlight-group"
    data-spotlight={lit ? '' : undefined}
    {...restProps}
    class={cn('relative isolate', className)}
    onpointermove={moveLights}
    onpointerleave={() => (lit = false)}
>
    <div
        aria-hidden="true"
        class="pointer-events-none absolute -inset-4 -z-1 mask-x-from-[calc(100%-1rem)] mask-y-from-[calc(100%-1rem)] bg-[radial-gradient(var(--glow-size)_circle_at_calc(var(--spot-x,50%)+1rem)_calc(var(--spot-y,50%)+1rem),var(--glow-color),transparent_60%)] opacity-0 transition-opacity duration-500 in-data-spotlight:opacity-100"
        style:--glow-size="{size / 2}px"
        style:--glow-color="color-mix(in oklch, {color} 18%, transparent)"
    ></div>
    {@render children?.()}
</div>
