<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterUncoverProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: FooterUncoverProps = $props();

    let height = $state(0);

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
