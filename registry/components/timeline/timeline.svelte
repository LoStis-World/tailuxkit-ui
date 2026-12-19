<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { TimelineProps } from './index.js';

    let {
        ref = $bindable(null),
        align = 'start',
        fill = false,
        class: className,
        children,
        ...restProps
    }: TimelineProps = $props();

    function scrollFallback(node: HTMLElement) {
        if (!fill || CSS.supports('animation-timeline', 'view()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/view-progress.js').then(({ viewProgress }) => {
            if (!cancelled) {
                const stops = [...node.children].map((item) =>
                    viewProgress(item as HTMLElement),
                );
                stop = () => stops.forEach((stopItem) => stopItem());
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    }
</script>

<ol
    bind:this={ref}
    {@attach scrollFallback}
    role="list"
    data-tlxk="timeline"
    data-align={align}
    data-fill={fill || undefined}
    {...restProps}
    class={cn('group/timeline relative [--marker:1.5rem]', className)}
>
    {@render children?.()}
</ol>
