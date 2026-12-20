<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { TooltipSide } from '../tooltip/index.js';

    export type TruncateProps = WithElementRef<
        HTMLAttributes<HTMLSpanElement>
    > & {
        text: string;
        lines?: number;
        side?: TooltipSide;
    };
</script>

<script lang="ts">
    import { Tooltip } from '../tooltip/index.js';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        text,
        lines = 1,
        side = 'top',
        class: className,
        ...restProps
    }: TruncateProps = $props();

    let cut = $state(false);

    function measure(node: HTMLSpanElement) {
        void text;

        const check = () => {
            cut =
                node.scrollHeight > node.clientHeight + 1 ||
                node.scrollWidth > node.clientWidth + 1;
        };

        const resize = new ResizeObserver(check);
        resize.observe(node);
        document.fonts?.ready.then(check);

        return () => resize.disconnect();
    }
</script>

<Tooltip {text} {side} class={cut ? undefined : 'hidden'}>
    {#snippet trigger({ props })}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <span
            bind:this={ref}
            {...props}
            {@attach measure}
            aria-describedby={undefined}
            tabindex={cut ? 0 : undefined}
            data-tlxk="truncate"
            data-cut={cut ? '' : undefined}
            style:--lines={lines}
            {...restProps}
            class={cn(
                'line-clamp-(--lines) wrap-break-word focus-visible:rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring',
                className,
            )}
        >
            {text}
        </span>
    {/snippet}
</Tooltip>
