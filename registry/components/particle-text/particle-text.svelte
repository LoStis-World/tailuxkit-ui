<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ParticleTextProps = WithElementRef<
        Omit<HTMLAttributes<HTMLSpanElement>, 'children'>,
        HTMLSpanElement
    > & {
        text: string;
        color?: string;
        density?: number;
        reach?: number;
        gust?: boolean;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { particles } from './particles.js';

    let {
        ref = $bindable(null),
        text,
        color = 'var(--primary)',
        density = 34,
        reach = 0.6,
        gust = true,
        class: className,
        ...restProps
    }: ParticleTextProps = $props();

    let label = $state<HTMLSpanElement | null>(null);
    let ready = $state(false);
</script>

<span
    bind:this={ref}
    data-tlxk="particle-text"
    data-ready={ready ? '' : undefined}
    {...restProps}
    class={cn('group/particles relative block', className)}
>
    {#key text}
        <span
            bind:this={label}
            class="block group-data-ready/particles:opacity-0 print:opacity-100!"
        >
            {text}
        </span>
    {/key}
    <canvas
        {@attach (canvas) =>
            label
                ? particles(label, canvas, {
                      density,
                      reach,
                      gust,
                      onready: (next) => (ready = next),
                  })
                : undefined}
        aria-hidden="true"
        style:caret-color={color}
        class="pointer-events-none absolute max-w-none transition-[color,caret-color] duration-[1ms] print:hidden"
    ></canvas>
</span>
