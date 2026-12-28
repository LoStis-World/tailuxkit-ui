<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterUncoverProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        strips?: string[];
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        strips = [],
        class: className,
        children,
        ...restProps
    }: FooterUncoverProps = $props();

    let height = $state(0);

    let radius = $state('0px');

    function matchPageCorners(node: HTMLElement) {
        const page = node.previousElementSibling;

        if (height && strips.length && page) {
            radius = getComputedStyle(page).borderBottomLeftRadius;
        }
    }

    function scrollToFocus({ target }: FocusEvent) {
        if (target instanceof HTMLElement && target.matches(':focus-visible')) {
            requestAnimationFrame(() =>
                target.scrollIntoView({ block: 'nearest' }),
            );
        }
    }
</script>

<div
    bind:this={ref}
    bind:offsetHeight={height}
    {@attach matchPageCorners}
    data-tlxk="footer-uncover"
    style:--footer-height={height ? `${height}px` : undefined}
    style:--footer-radius={radius}
    style:--footer-strips={strips.length
        ? strips
              .map(
                  (color, i) =>
                      `0 calc(${i + 1} * 6rem * var(--view-progress) * (1 - var(--view-progress))) ${color}`,
              )
              .join(', ')
        : undefined}
    onfocusin={scrollToFocus}
    {...restProps}
    class={cn(
        'bottom-[min(0px,calc(100svh-var(--footer-top,0px)-var(--footer-height,200svh)))] z-0 motion-safe:not-has-focus-visible:sticky print:static',
        strips.length > 0 &&
            '[--footer-reach:min(var(--footer-height,0px),calc(100svh-var(--footer-top,0px)))] motion-safe:[animation:view-progress_linear_both] motion-safe:[animation-timeline:scroll(nearest)] motion-safe:[animation-range:calc(100%-var(--footer-height))_calc(100%-var(--footer-height)+var(--footer-reach))] motion-safe:before:pointer-events-none motion-safe:before:inset-x-0 motion-safe:before:bottom-full motion-safe:before:z-1 motion-safe:before:h-screen motion-safe:before:rounded-b-(--footer-radius) motion-safe:before:[box-shadow:var(--footer-strips)] motion-safe:before:[translate:0_calc((1-var(--view-progress))*var(--footer-reach))] motion-safe:not-has-focus-visible:before:absolute print:before:hidden',
        className,
    )}
>
    {@render children()}
</div>
