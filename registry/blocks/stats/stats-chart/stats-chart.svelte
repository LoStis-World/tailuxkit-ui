<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatsChartBar = { label: string; value: number };

    export type StatsChartProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        value?: string;
        valueLabel?: string;
        caption?: string;
        unit?: string;
        bars?: StatsChartBar[];
        highlight?: number;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Last week',
        title = 'Friday is pizza day',
        value = '61,800',
        valueLabel = 'orders in seven days',
        caption = 'Orders per day across all cities, last week.',
        unit = 'orders',
        bars = [
            { label: 'Mon', value: 6200 },
            { label: 'Tue', value: 6900 },
            { label: 'Wed', value: 7400 },
            { label: 'Thu', value: 8300 },
            { label: 'Fri', value: 12600 },
            { label: 'Sat', value: 11300 },
            { label: 'Sun', value: 9100 },
        ],
        highlight = 4,
        class: className,
        ...restProps
    }: StatsChartProps = $props();

    const peak = $derived(Math.max(1, ...bars.map((bar) => bar.value)));
    const format = new Intl.NumberFormat('en', { notation: 'compact' });
    const full = new Intl.NumberFormat('en');
</script>

<section
    bind:this={ref}
    data-tlxk="stats-chart"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-end lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        <p
            class="mt-8 font-heading text-6xl font-semibold tracking-tight tabular-nums"
        >
            {value}
        </p>
        <p class="mt-2 text-muted-foreground">{valueLabel}</p>
    </div>
    <figure class="rounded-[calc(var(--radius)*2.5)] border bg-card p-6 sm:p-8">
        <ol class="flex h-64 items-end gap-2 sm:gap-3">
            {#each bars as bar, i (bar.label)}
                <li
                    class="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                    <span
                        class={cn(
                            'text-xs tabular-nums',
                            i === highlight
                                ? 'font-semibold'
                                : 'text-muted-foreground',
                        )}
                    >
                        <span aria-hidden="true">
                            {format.format(bar.value)}
                        </span>
                        <span class="sr-only">
                            {bar.label}: {full.format(bar.value)}
                            {unit}
                        </span>
                    </span>
                    <span
                        aria-hidden="true"
                        style:height="{(bar.value / peak) * 100}%"
                        class={cn(
                            'w-full rounded-t-[calc(var(--radius)*0.75)]',
                            i === highlight ? 'bg-primary' : 'bg-foreground/12',
                        )}
                    ></span>
                    <span
                        aria-hidden="true"
                        class="text-xs text-muted-foreground"
                    >
                        {bar.label}
                    </span>
                </li>
            {/each}
        </ol>
        {#if caption}
            <figcaption
                class="mt-6 border-t pt-4 text-sm text-muted-foreground"
            >
                {caption}
            </figcaption>
        {/if}
    </figure>
</section>
