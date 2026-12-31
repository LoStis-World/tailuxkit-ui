<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements';
    import * as Card from '@/components/ui/card';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';
    import { getRelativePointer } from '@/lib/get-relative-pointer.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        color = 'var(--primary)',
        size = 350,
        light = 'border',
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        color?: string;
        size?: number;
        light?: 'border' | 'fill';
    } = $props();

    let spotX = $state(0);
    let spotY = $state(0);
    let hovering = $state(false);

    function handlePointerMove(event: PointerEvent) {
        const { x, y } = getRelativePointer(
            event,
            event.currentTarget as HTMLElement,
        );
        spotX = x;
        spotY = y;
    }
</script>

<Card.Root
    bind:ref
    data-tlxk="spotlight-card"
    data-spotlight={hovering ? '' : undefined}
    {...restProps}
    class={cn('relative isolate', className)}
    onpointermove={(event) => {
        hovering = true;
        handlePointerMove(event);
    }}
    onpointerleave={() => (hovering = false)}
>
    <div
        aria-hidden="true"
        data-tlxk="spotlight-card-light"
        data-light={light}
        class="pointer-events-none absolute inset-0 -z-1 rounded-[inherit] bg-[radial-gradient(var(--spot-size)_circle_at_var(--spot-x)_var(--spot-y),var(--spot-color),transparent_70%)] data-[light=border]:p-[1.5px] data-[light=border]:[mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)] opacity-0 transition-opacity duration-250 ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] in-data-spotlight:opacity-100"
        style:--spot-x="{spotX}px"
        style:--spot-y="{spotY}px"
        style:--spot-size="{size}px"
        style:--spot-color={light === 'fill'
            ? `color-mix(in oklch, ${color} 15%, transparent)`
            : `color-mix(in oklab, ${color} 75%, var(--foreground))`}
    ></div>
    {@render children?.()}
</Card.Root>
