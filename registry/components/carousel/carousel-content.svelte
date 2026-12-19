<script lang="ts" module>
    import type { Attachment } from 'svelte/attachments';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CarouselContentProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getCarouselContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: CarouselContentProps = $props();

    const ctx = getCarouselContext();

    const engine: Attachment<HTMLElement> = (node) => {
        const config = {
            loop: ctx.loop,
            align: ctx.align,
            autoplay: ctx.autoplay,
            reduced: ctx.reduced(),
        };
        let destroy: (() => void) | undefined;
        let cancelled = false;

        import('./carousel.svelte.js').then(({ carouselEngine }) => {
            if (cancelled) {
                return;
            }

            const handle = carouselEngine(node, {
                ...config,
                onActive: ctx.setActive,
                onReach: ctx.setReach,
            });

            ctx.setHandle(handle);
            destroy = handle.destroy;
        });

        return () => {
            cancelled = true;
            ctx.setHandle(null);
            destroy?.();
        };
    };

    const dragEnhancement: Attachment<HTMLElement> = (node) => {
        if (
            !ctx.drag ||
            typeof matchMedia === 'undefined' ||
            !matchMedia('(min-width: 1024px)').matches
        ) {
            return;
        }

        let destroy: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/drag-scroll.js').then(({ dragScroll }) => {
            if (cancelled) {
                return;
            }

            destroy = dragScroll(node);
        });

        return () => {
            cancelled = true;
            destroy?.();
        };
    };
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div
    bind:this={ref}
    {@attach engine}
    {@attach dragEnhancement}
    data-tlxk="carousel-content"
    tabindex="0"
    {...restProps}
    class={cn(
        'no-scrollbar relative flex snap-x snap-proximity data-drag:cursor-grab data-[drag=active]:cursor-grabbing data-[drag=active]:select-none motion-safe:scroll-smooth gap-(--carousel-gap) overflow-x-auto overscroll-x-contain outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
    )}
>
    {@render children()}
</div>
