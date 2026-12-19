<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StickyStackProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        as?: 'div' | 'section' | 'ul' | 'ol';
        top?: string;
        offset?: string;
        gap?: string;
        shrink?: number;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { setStickyStackContext } from './context.js';

    let {
        ref = $bindable(null),
        as = 'div',
        top = '1.5rem',
        offset = '0.75rem',
        gap = '60vh',
        shrink = 0,
        class: className,
        children,
        ...restProps
    }: StickyStackProps = $props();

    let index = 0;

    setStickyStackContext({
        get top() {
            return top;
        },
        get offset() {
            return offset;
        },
        claimIndex: () => index++,
    });

    function shrinkFallback(node: HTMLElement) {
        if (shrink <= 0 || CSS.supports('animation-timeline', 'scroll()')) {
            return;
        }

        let teardown: (() => void) | undefined;
        let cancelled = false;

        import('./sticky-stack.svelte.js').then(({ stickyStackShrink }) => {
            if (!cancelled) {
                teardown = stickyStackShrink(node, () => shrink);
            }
        });

        return () => {
            cancelled = true;
            teardown?.();
        };
    }
</script>

<svelte:element
    this={as}
    bind:this={ref}
    {@attach shrinkFallback}
    data-tlxk="sticky-stack"
    style:--sticky-stack-gap={gap}
    style:--ss-shrink={shrink > 0 ? shrink : undefined}
    {...restProps}
    class={cn(
        'flex flex-col gap-(--sticky-stack-gap)',
        shrink > 0 && 'sticky-stack-shrink',
        className,
    )}
>
    {@render children()}
</svelte:element>
