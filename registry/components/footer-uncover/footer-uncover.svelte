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

        if (height && page) {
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

{#if strips.length}
    <div
        {@attach matchPageCorners}
        aria-hidden="true"
        style:--footer-height={height ? `${height}px` : undefined}
        style:--footer-radius={radius}
        style:--footer-layer="min(var(--footer-strip, 3.5rem), (1 -
        var(--view-progress)) * var(--footer-reach) / {strips.length})"
        style:--footer-strips={strips
            .map(
                (color, i) => `0 calc(${i + 1} * var(--footer-layer)) ${color}`,
            )
            .join(', ')}
        class={cn(
            'pointer-events-none relative z-1 -mb-(--footer-radius) hidden h-0 [--footer-cover:calc(var(--footer-height,0px)-var(--footer-radius))] [--footer-reach:min(var(--footer-cover),calc(100svh-var(--footer-top,0px)))] [animation-range:calc(100%-var(--footer-cover))_calc(100%-var(--footer-cover)+var(--footer-reach))] [animation-timeline:scroll(nearest)] [animation:view-progress_linear_both] before:absolute before:inset-x-0 before:bottom-0 before:h-screen before:rounded-b-(--footer-radius) before:[box-shadow:var(--footer-strips)] before:transition-[box-shadow] before:duration-[calc(900ms*var(--motion-tempo,1))] before:ease-[cubic-bezier(0.25,0.5,0.3,1)] has-[+_*_:focus-visible]:before:hidden motion-safe:supports-[animation-timeline:scroll()]:block print:hidden!',
            className,
        )}
    ></div>
{/if}

<div
    bind:this={ref}
    bind:offsetHeight={height}
    data-tlxk="footer-uncover"
    style:--footer-height={height ? `${height}px` : undefined}
    onfocusin={scrollToFocus}
    {...restProps}
    class={cn(
        'bottom-[min(0px,calc(100svh-var(--footer-top,0px)-var(--footer-height,200svh)))] z-0 motion-safe:not-has-focus-visible:sticky print:static',
        className,
    )}
>
    {@render children()}
</div>
