<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FlipCardDirection = 'left' | 'right' | 'up' | 'down';
    export type FlipCardTrigger = 'hover' | 'manual';

    export type FlipCardProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        direction?: FlipCardDirection;
        trigger?: FlipCardTrigger;
        flipped?: boolean;
        perspective?: number;
        duration?: number;
        front: Snippet;
        back: Snippet;
    };

    const ROTATE: Record<FlipCardDirection, string> = {
        left: 'rotateY(-180deg)',
        right: 'rotateY(180deg)',
        up: 'rotateX(180deg)',
        down: 'rotateX(-180deg)',
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        direction = 'left',
        trigger = 'hover',
        flipped = $bindable(false),
        perspective = 1200,
        duration = 600,
        front,
        back,
        class: className,
        ...restProps
    }: FlipCardProps = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="flip-card"
    data-trigger={trigger}
    data-flipped={trigger === 'manual' && flipped ? '' : undefined}
    style:--flip-perspective="{perspective}px"
    style:--flip-duration="{duration}ms"
    style:--flip-rotate={ROTATE[direction]}
    {...restProps}
    class={cn(
        'group/flip relative perspective-(--flip-perspective)',
        className,
    )}
>
    <div
        class={cn(
            'relative h-full transform-3d motion-safe:transition-transform motion-safe:duration-(--flip-duration) motion-safe:ease-[cubic-bezier(0.4,0.2,0.2,1)] group-data-flipped/flip:transform-(--flip-rotate)',
            trigger === 'hover' &&
                'group-focus-within/flip:transform-(--flip-rotate) group-hover/flip:transform-(--flip-rotate)',
        )}
    >
        <div
            data-tlxk="flip-card-face"
            aria-hidden={trigger === 'manual' ? flipped : undefined}
            class="absolute inset-0 backface-hidden"
        >
            {@render front()}
        </div>
        <div
            data-tlxk="flip-card-face"
            data-back
            aria-hidden={trigger === 'manual' ? !flipped : true}
            class="absolute inset-0 transform-(--flip-rotate) backface-hidden"
        >
            {@render back()}
        </div>
    </div>
</div>
