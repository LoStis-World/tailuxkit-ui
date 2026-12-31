<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GrainGroup = {
        label: string;
        value: number;
        highlight?: boolean;
    };

    export type GrainChartProps = WithElementRef<
        Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
        HTMLDivElement
    > & {
        groups: GrainGroup[];
        next?: number[];
        mix?: number;
        grain?: number;
        color?: string;
        format?: (value: number) => string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { grains } from './grains.js';

    let {
        ref = $bindable(null),
        groups,
        next,
        mix = 0,
        grain = 1,
        color = 'var(--primary)',
        format = String,
        class: className,
        ...restProps
    }: GrainChartProps = $props();

    let ready = $state(false);

    const shown = $derived(
        groups.map(({ value }, i) =>
            next ? value + ((next[i] ?? 0) - value) * mix : value,
        ),
    );
    const most = $derived(
        Math.max(1, ...groups.map(({ value }) => value), ...(next ?? [])),
    );
</script>

<div
    bind:this={ref}
    data-tlxk="grain-chart"
    data-ready={ready ? '' : undefined}
    {...restProps}
    class={cn('group/grains flex h-96 flex-col', className)}
>
    <div class="relative min-h-0 flex-1 border-b">
        <div
            aria-hidden="true"
            class="grid h-full auto-cols-fr grid-flow-col items-end group-data-ready/grains:invisible"
        >
            {#each groups as group, i (group.label)}
                <span
                    class={cn(
                        'mx-[9%] rounded-t-sm',
                        !group.highlight && 'bg-muted-foreground/60',
                    )}
                    style:height="{(shown[i] / most) * 100}%"
                    style:background-color={group.highlight ? color : undefined}
                ></span>
            {/each}
        </div>
        <canvas
            {@attach (canvas) => {
                const chart = grains(canvas, (next) => (ready = next));

                $effect(() =>
                    next
                        ? chart.compare(groups, next, grain)
                        : chart.show(groups, grain),
                );
                $effect(() => chart.mix(mix));

                return chart.destroy;
            }}
            aria-hidden="true"
            style:caret-color={color}
            class="pointer-events-none absolute inset-0 size-full text-muted-foreground/60 transition-[color,caret-color] duration-[1ms]"
        ></canvas>
    </div>
    <dl class="grid auto-cols-fr grid-flow-col pt-3 text-center">
        {#each groups as group, i (group.label)}
            <div class="flex flex-col-reverse justify-end px-1">
                <dt
                    class="text-xs text-balance text-muted-foreground sm:text-sm"
                >
                    {group.label}
                </dt>
                <dd
                    class="font-heading text-xl font-semibold tabular-nums sm:text-2xl"
                >
                    {format(next ? Math.round(shown[i]) : group.value)}
                </dd>
            </div>
        {/each}
    </dl>
</div>
