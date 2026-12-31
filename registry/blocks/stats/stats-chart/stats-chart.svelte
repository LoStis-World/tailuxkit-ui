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
        'mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:items-stretch lg:gap-16',
        className,
    )}
>
    <div class="flex flex-col">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        <p
            class="mt-auto pt-10 font-heading text-6xl/none font-semibold tracking-tighter xl:text-7xl/none tabular-nums"
        >
            {value}
        </p>
        <p class="mt-3 text-muted-foreground">{valueLabel}</p>
    </div>
    <figure
        class="view-track rounded-[calc(var(--radius)*3)] border bg-card p-6 sm:p-8"
    >
        <ol class="flex h-80 items-end sm:h-[26rem] gap-2 sm:gap-3">
            {#each bars as bar, i (bar.label)}
                <li class="flex h-full flex-1 flex-col gap-2">
                    <span class="flex min-h-0 flex-1 items-end pt-7">
                        <span
                            style:height="{(bar.value / peak) * 100}%"
                            class="relative w-full"
                        >
                            <span
                                class={cn(
                                    'absolute inset-x-0 bottom-full pb-2 text-center text-xs tabular-nums sm:text-sm',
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
                                style:--view-from={0.08 +
                                    (i / bars.length) * 0.12}
                                style:--view-to={0.3 + (i / bars.length) * 0.12}
                                class={cn(
                                    'block size-full rounded-t-[calc(var(--radius)*0.75)] view-steps [--clip-from:inset(100%_0_0_0)] [--clip-to:inset(0)] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-steps:view-clip]',
                                    i === highlight
                                        ? 'bg-primary'
                                        : 'bg-foreground/12',
                                )}
                            ></span>
                        </span>
                    </span>
                    <span
                        aria-hidden="true"
                        class="text-center text-xs text-muted-foreground sm:text-sm"
                    >
                        {bar.label}
                    </span>
                </li>
            {/each}
        </ol>
        {#if caption}
            <figcaption class="mt-6 border-t pt-4 text-muted-foreground">
                {caption}
            </figcaption>
        {/if}
    </figure>
</section>
