<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DioramaProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        perspective?: number;
        tilt?: number;
        blur?: boolean;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { useMousePosition } from '@/hooks/use-mouse-position.svelte.js';
    import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';

    let {
        ref = $bindable(null),
        perspective = 1200,
        tilt = 8,
        blur = false,
        class: className,
        children,
        ...restProps
    }: DioramaProps = $props();

    const mouse = useMousePosition();
    const reduced = useReducedMotion();
</script>

<div
    bind:this={ref}
    data-tlxk="diorama"
    data-dof={blur ? '' : undefined}
    {...restProps}
    style:--dio-persp="{perspective}px"
    style:--dio-tilt={tilt}
    style:--dio-mx={reduced.current ? 0 : mouse.fractionX - 0.5}
    style:--dio-my={reduced.current ? 0 : mouse.fractionY - 0.5}
    class={cn(
        'group/diorama relative overflow-clip perspective-(--dio-persp)',
        className,
    )}
>
    <div
        class="absolute inset-0 transform-[rotateX(calc(var(--dio-my,0)*var(--dio-tilt,8)*1deg))_rotateY(calc(var(--dio-mx,0)*var(--dio-tilt,8)*-1deg))] transform-3d motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transform-none"
    >
        {@render children()}
    </div>
</div>
