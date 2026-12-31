<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type OrbitingCirclesRingProps = WithElementRef<
        Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
        HTMLDivElement
    > & {
        radius?: string;
        duration?: string;
        reverse?: boolean;
        path?: boolean;
        children: Snippet;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        radius = '8rem',
        duration = '20s',
        reverse = false,
        path = true,
        class: className,
        children,
        ...restProps
    }: OrbitingCirclesRingProps = $props();

    const siblingFallback: Attachment<HTMLElement> = (node) => {
        if (CSS.supports('order', 'sibling-index()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/sibling-index.js').then(({ siblingIndex }) => {
            if (!cancelled) {
                stop = siblingIndex(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    };
</script>

<div
    bind:this={ref}
    data-tlxk="orbiting-circles-ring"
    data-reverse={reverse || undefined}
    data-path={path || undefined}
    style:--orbit-radius={radius}
    style:--orbit-duration={duration}
    {...restProps}
    class={cn(
        'pointer-events-none grid size-[calc(var(--orbit-radius)*2)] place-items-center [--orbit-counter:reverse] [--orbit-dir:normal] data-reverse:[--orbit-counter:normal] data-reverse:[--orbit-dir:reverse] data-path:before:col-start-1 data-path:before:row-start-1 data-path:before:size-full data-path:before:rounded-full data-path:before:border data-path:before:border-border',
        className,
    )}
>
    <div
        {@attach siblingFallback}
        class="col-start-1 row-start-1 grid size-full place-items-center [animation-direction:var(--orbit-dir)]! [animation-duration:var(--orbit-duration)]! [animation-play-state:var(--orbit-play,running)]! motion-safe:animate-spin *:pointer-events-auto *:col-start-1 *:row-start-1 *:[--orbit-angle:calc(1turn/var(--sibling-count,1)*(var(--sibling-index,1)-1))] *:[animation-direction:var(--orbit-counter)]! *:[animation-duration:var(--orbit-duration)]! *:translate-x-[calc(cos(var(--orbit-angle))*var(--orbit-radius))] *:translate-y-[calc(sin(var(--orbit-angle))*var(--orbit-radius))] motion-safe:*:animate-spin *:[animation-play-state:var(--orbit-play,running)]! supports-[order:sibling-index()]:*:[--orbit-angle:calc(1turn/sibling-count()*(sibling-index()-1))]"
    >
        {@render children()}
    </div>
</div>
