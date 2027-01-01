<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DashboardMetric = {
        label: string;
        value: string;
        change?: number;
        good?: 'up' | 'down';
        trend?: number[];
        previous?: number[];
        href?: string;
    };

    export type DashboardMetricsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        metrics?: DashboardMetric[];
        currentLabel?: string;
        previousLabel?: string;
        moreLabel?: string;
        lessLabel?: string;
        sameLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import * as Card from '@/components/ui/card';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'The library this week',
        description = 'Monday to Sunday, next to the week before.',
        metrics = [
            {
                label: 'Books lent',
                value: '1,284',
                change: 12,
                trend: [142, 168, 151, 189, 204, 262, 168],
                previous: [138, 149, 160, 158, 171, 224, 146],
            },
            {
                label: 'New readers',
                value: '47',
                change: 31,
                trend: [4, 6, 5, 7, 6, 13, 6],
                previous: [5, 4, 5, 6, 4, 8, 4],
            },
            {
                label: 'Waiting to be picked up',
                value: '93',
                change: 8,
                good: 'down',
                trend: [71, 74, 82, 80, 88, 97, 93],
                previous: [80, 84, 79, 86, 90, 88, 86],
            },
            {
                label: 'Overdue',
                value: '38',
                change: -19,
                good: 'down',
                trend: [52, 50, 47, 48, 44, 41, 38],
                previous: [44, 45, 49, 48, 50, 49, 47],
            },
        ],
        currentLabel = 'This week',
        previousLabel = 'Last week',
        moreLabel = 'more than last week',
        lessLabel = 'less than last week',
        sameLabel = 'Same as last week',
        class: className,
        ...restProps
    }: DashboardMetricsProps = $props();

    const uid = $props.id();

    function scaleOf({ trend = [], previous = [] }: DashboardMetric) {
        const values = [...trend, ...previous];
        const low = Math.min(...values);
        const span = Math.max(...values) - low || 1;

        return (value: number) => 92 - ((value - low) / span) * 84;
    }

    function line(values: number[], y: (value: number) => number) {
        return values
            .map(
                (value, i) =>
                    `${i ? 'L' : 'M'}${((i / Math.max(values.length - 1, 1)) * 100).toFixed(2)} ${y(value).toFixed(2)}`,
            )
            .join('');
    }

    function changeText(change: number) {
        return change === 0
            ? sameLabel
            : `${Math.abs(change)}% ${change > 0 ? moreLabel : lessLabel}`;
    }
</script>

<section
    bind:this={ref}
    data-tlxk="dashboard-metrics"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-6xl p-4 sm:p-6', className)}
>
    <header
        class="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3"
    >
        <div>
            <Heading as="h2" id="{uid}-title" class="mb-0 text-xl">
                {title}
            </Heading>
            {#if description}
                <p class="mt-1 text-sm text-muted-foreground">{description}</p>
            {/if}
        </div>
        {#if metrics.some(({ previous }) => previous?.length)}
            <p
                aria-hidden="true"
                class="flex gap-5 text-sm text-muted-foreground"
            >
                <span
                    class="flex items-center gap-2 before:h-0.5 before:w-4 before:rounded-full before:bg-[var(--primary-text,var(--primary))]"
                >
                    {currentLabel}
                </span>
                <span
                    class="flex items-center gap-2 before:w-4 before:border-t-2 before:border-dashed before:border-foreground/35"
                >
                    {previousLabel}
                </span>
            </p>
        {/if}
    </header>

    <Card.Root class="py-0 text-base">
        <ul
            role="list"
            class="grid gap-px bg-border @3xl:grid-cols-[1.25fr_1fr]"
            style:--rows={Math.max(metrics.length - 1, 1)}
        >
            {#each metrics as metric, m (metric.label)}
                {const y = $derived(scaleOf(metric))}
                {const last = $derived(metric.trend?.at(-1))}
                <li
                    data-tlxk="dashboard-metrics-item"
                    class={cn(
                        'group/metric relative grid bg-card p-5 text-card-foreground',
                        m === 0
                            ? 'gap-y-6 @3xl:row-span-(--rows) @3xl:grid-rows-[auto_1fr] @3xl:p-7'
                            : 'grid-cols-[minmax(0,1fr)_minmax(6rem,38%)] items-center gap-x-6',
                        metric.href &&
                            'transition-colors hover:bg-muted/60 has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50 has-[a:focus-visible]:ring-inset',
                    )}
                >
                    <div>
                        <p class="text-sm text-muted-foreground">
                            {#if metric.href}
                                <a
                                    href={metric.href}
                                    class="outline-none after:absolute after:inset-0"
                                >
                                    {metric.label}
                                </a>
                            {:else}
                                {metric.label}
                            {/if}
                        </p>
                        <p
                            class={cn(
                                'mt-1 font-heading font-semibold tracking-tight tabular-nums',
                                m === 0 ? 'text-5xl' : 'text-2xl',
                            )}
                        >
                            {metric.value}
                        </p>
                        {#if metric.change !== undefined}
                            <p
                                class={cn(
                                    'mt-1.5 flex items-start gap-1.5 text-sm',
                                    metric.change === 0
                                        ? 'text-muted-foreground'
                                        : metric.change > 0 ===
                                            (metric.good !== 'down')
                                          ? 'text-[var(--primary-text,var(--primary))]'
                                          : 'text-destructive',
                                )}
                            >
                                {#if metric.change !== 0}
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="2.5"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        aria-hidden="true"
                                        class={cn(
                                            'mt-0.5 size-4 shrink-0',
                                            metric.change < 0 && 'rotate-90',
                                        )}
                                    >
                                        <path d="M7 17 17 7M9 7h8v8" />
                                    </svg>
                                {/if}
                                {changeText(metric.change)}
                            </p>
                        {/if}
                    </div>

                    {#if metric.trend?.length && last !== undefined}
                        <div
                            class={cn(
                                'relative me-1.5',
                                m === 0 ? 'min-h-36' : 'h-14',
                            )}
                        >
                            <svg
                                viewBox="0 0 100 100"
                                preserveAspectRatio="none"
                                fill="none"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                role="img"
                                aria-label="{metric.label}, {currentLabel.toLowerCase()}: {metric.trend.join(
                                    ', ',
                                )}"
                                class="absolute inset-0 size-full overflow-visible *:[vector-effect:non-scaling-stroke]"
                            >
                                {#if m === 0}
                                    <path
                                        d="{line(metric.trend, y)}V100H0Z"
                                        class="fill-primary/10"
                                    />
                                {/if}
                                {#if metric.previous?.length}
                                    <path
                                        d={line(metric.previous, y)}
                                        stroke-dasharray="1 5"
                                        class="stroke-foreground/35"
                                    />
                                {/if}
                                <path
                                    d={line(metric.trend, y)}
                                    class="stroke-[var(--primary-text,var(--primary))]"
                                />
                            </svg>
                            <span
                                aria-hidden="true"
                                style:top="{y(last)}%"
                                class="absolute left-full size-2.5 -translate-1/2 rounded-full bg-[var(--primary-text,var(--primary))] ring-2 ring-card"
                            ></span>
                        </div>
                    {/if}
                </li>
            {/each}
        </ul>
    </Card.Root>
</section>
