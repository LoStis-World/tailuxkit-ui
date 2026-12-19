<script module lang="ts">
    export async function requestGyroscopePermission(): Promise<boolean> {
        if (typeof DeviceOrientationEvent === 'undefined') {
            return true;
        }

        const Requestable = DeviceOrientationEvent as unknown as {
            requestPermission?: () => Promise<'granted' | 'denied'>;
        };

        if (typeof Requestable.requestPermission !== 'function') {
            return true;
        }

        try {
            return (await Requestable.requestPermission()) === 'granted';
        } catch {
            return false;
        }
    }
</script>

<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements';
    import * as Card from '@/components/ui/card';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';
    import { getRelativePointer } from '@/lib/get-relative-pointer.js';
    import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';

    let {
        ref = $bindable(null),
        class: className,
        style: userStyle,
        children,
        maxTilt = 12,
        scale = 1.02,
        glare = true,
        perspective = 900,
        gyroscope = false,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        maxTilt?: number;
        scale?: number;
        glare?: boolean;
        perspective?: number;
        gyroscope?: boolean;
    } = $props();

    let rotateX = $state(0);
    let rotateY = $state(0);
    let glareX = $state(50);
    let glareY = $state(50);
    let hovering = $state(false);

    const reducedMotion = useReducedMotion();

    function handlePointerMove(event: PointerEvent) {
        if (reducedMotion.current) {
            return;
        }

        const { fractionX, fractionY } = getRelativePointer(
            event,
            event.currentTarget as HTMLElement,
        );

        hovering = true;
        rotateY = (fractionX - 0.5) * 2 * maxTilt;
        rotateX = (0.5 - fractionY) * 2 * maxTilt;
        glareX = fractionX * 100;
        glareY = fractionY * 100;
    }

    function reset() {
        hovering = false;
        rotateX = 0;
        rotateY = 0;
    }

    function handleOrientation(event: DeviceOrientationEvent) {
        if (
            reducedMotion.current ||
            hovering ||
            event.beta === null ||
            event.gamma === null
        ) {
            return;
        }

        rotateX = Math.max(-maxTilt, Math.min(maxTilt, (event.beta - 45) / 4));
        rotateY = Math.max(-maxTilt, Math.min(maxTilt, event.gamma / 4));
    }

    const transformStyle = $derived(
        `transform: perspective(${perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(${hovering ? scale : 1}); transition-duration: ${hovering ? '200ms' : '500ms'}; --tilt-lift: ${hovering ? 1 : 0};`,
    );
</script>

<svelte:window
    ondeviceorientation={gyroscope ? handleOrientation : undefined}
/>

<Card.Root
    bind:ref
    data-tlxk="tilt-card"
    {...restProps}
    class={cn(
        'relative overflow-visible transform-3d ease-[cubic-bezier(0.16,1,0.3,1)] transition-transform',
        className,
    )}
    style={userStyle ? `${userStyle}; ${transformStyle}` : transformStyle}
    onpointermove={handlePointerMove}
    onpointerleave={reset}
>
    {#if glare}
        <div
            aria-hidden="true"
            class="pointer-events-none absolute inset-0 z-1 rounded-[inherit] bg-[radial-gradient(circle_at_var(--glare-x)_var(--glare-y),var(--glare-color,oklch(1_0_0/0.35)),transparent_60%)] transition-opacity duration-200"
            style:--glare-x="{glareX}%"
            style:--glare-y="{glareY}%"
            style:opacity={hovering ? 0.6 : 0}
        ></div>
    {/if}
    {@render children?.()}
</Card.Root>
