<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContourTextProps = WithElementRef<
        Omit<HTMLAttributes<HTMLSpanElement>, 'children'>,
        HTMLSpanElement
    > & {
        text: string;
        color?: string;
        levels?: number;
        lift?: number;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { contours } from './contours.js';

    let {
        ref = $bindable(null),
        text,
        color = 'var(--primary)',
        levels = 12,
        lift = 0.7,
        class: className,
        ...restProps
    }: ContourTextProps = $props();

    let label = $state<HTMLSpanElement | null>(null);
</script>

<span
    bind:this={ref}
    data-tlxk="contour-text"
    {...restProps}
    class={cn('relative isolate block py-[1em]', className)}
>
    {#key text}
        <span bind:this={label} class="block">{text}</span>
    {/key}
    <canvas
        {@attach (canvas) =>
            label && canvas.parentElement
                ? contours(canvas.parentElement, label, canvas, {
                      levels,
                      lift,
                  })
                : undefined}
        aria-hidden="true"
        style:color
        class="pointer-events-none absolute inset-0 -z-10 size-full mask-[linear-gradient(to_right,transparent,#000_15%,#000_85%,transparent),linear-gradient(to_bottom,transparent,#000_20%,#000_80%,transparent)] mask-intersect transition-[color] duration-[1ms] print:hidden"
    ></canvas>
</span>
