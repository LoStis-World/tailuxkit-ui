<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DashboardChartPeriod = {
        label: string;
        note?: string;
        labels: string[];
        values: number[];
        previous?: number[];
    };

    export type DashboardChartProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        unit?: string;
        periods?: DashboardChartPeriod[];
        period?: string;
        periodLabel?: string;
        currentLabel?: string;
        previousLabel?: string;
        tableLabel?: string;
        pointLabel?: string;
        format?: (value: number) => string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import * as Card from '@/components/ui/card';
    import * as Table from '@/components/ui/table';
    import { Heading } from '@/components/heading';
    import { SegmentedControl } from '@/components/segmented-control';

    let {
        ref = $bindable(null),
        title = 'Books lent',
        unit = 'loans',
        periods = [
            {
                label: 'Day',
                note: 'Saturday by the hour',
                labels: [
                    '9:00',
                    '10:00',
                    '11:00',
                    '12:00',
                    '13:00',
                    '14:00',
                    '15:00',
                    '16:00',
                ],
                values: [28, 41, 52, 46, 33, 27, 21, 14],
                previous: [22, 36, 49, 38, 30, 21, 19, 9],
            },
            {
                label: 'Week',
                note: 'Monday to Sunday',
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                values: [142, 168, 151, 189, 204, 262, 168],
                previous: [138, 149, 160, 158, 171, 224, 146],
            },
            {
                label: 'Year',
                note: 'January to December',
                labels: [
                    'Jan',
                    'Feb',
                    'Mar',
                    'Apr',
                    'May',
                    'Jun',
                    'Jul',
                    'Aug',
                    'Sep',
                    'Oct',
                    'Nov',
                    'Dec',
                ],
                values: [
                    4210, 3890, 4460, 4120, 3740, 3510, 4980, 5240, 4390, 4720,
                    5010, 4630,
                ],
                previous: [
                    3980, 3720, 4010, 4230, 3890, 3460, 4320, 4610, 4180, 4270,
                    4480, 4390,
                ],
            },
        ],
        period = $bindable(periods[1]?.label ?? periods[0]?.label ?? ''),
        periodLabel = 'Period',
        currentLabel = 'Now',
        previousLabel = 'Before',
        tableLabel = 'Show the numbers as a table',
        pointLabel = 'Read a single value',
        format = (value) => value.toLocaleString('en-US'),
        class: className,
        ...restProps
    }: DashboardChartProps = $props();

    const uid = $props.id();

    let picked = $state<number | null>(null);

    const shown = $derived(
        periods.find(({ label }) => label === period) ?? periods[0],
    );
    const points = $derived(
        (shown?.values ?? []).map((value, i) => ({
            label: shown.labels[i] ?? '',
            value,
            previous: shown.previous?.[i],
        })),
    );
    const steps = $derived(
        Math.max(1, ...periods.map(({ values }) => values.length - 1)),
    );
    const compares = $derived(
        points.some(({ previous }) => previous !== undefined),
    );
    const ticks = $derived(
        ticksFor([...(shown?.values ?? []), ...(shown?.previous ?? [])]),
    );
    const top = $derived(ticks[ticks.length - 1] || 1);
    const active = $derived(
        picked === null
            ? null
            : Math.min(picked, Math.max(points.length - 1, 0)),
    );

    const sum = (values: number[]) =>
        values.reduce((total, value) => total + value, 0);
    const across = (i: number) =>
        points.length > 1 ? (i / (points.length - 1)) * 100 : 50;
    const up = (value: number) => 100 - (value / top) * 100;

    function ticksFor(values: number[]) {
        const most = Math.max(1, ...values);
        const rough = most / 4;
        const size = 10 ** Math.floor(Math.log10(rough));
        const step =
            [1, 2, 2.5, 5, 10].map((n) => n * size).find((n) => n >= rough) ??
            rough;

        return Array.from(
            { length: Math.ceil(most / step) + 1 },
            (_, i) => i * step,
        );
    }

    function shape(values: number[]) {
        const last = values.length - 1;
        const stops = values.map((_, i) =>
            last ? Math.round((i / last) * steps) : 0,
        );
        let from = 0;

        return Array.from({ length: steps + 1 }, (_, i) => {
            while (from < last - 1 && i > stops[from + 1]) {
                from++;
            }

            const to = Math.min(from + 1, last);
            const part =
                to === from
                    ? 0
                    : (i - stops[from]) / (stops[to] - stops[from] || 1);
            const x = across(from) + (across(to) - across(from)) * part;
            const y =
                up(values[from]) + (up(values[to]) - up(values[from])) * part;

            return `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`;
        }).join('');
    }

    function read(event: PointerEvent & { currentTarget: HTMLElement }) {
        const box = event.currentTarget.getBoundingClientRect();
        const part = (event.clientX - box.left) / box.width;

        picked = Math.round(
            Math.min(1, Math.max(0, part)) * (points.length - 1),
        );
    }

    function leave(event: PointerEvent & { currentTarget: HTMLElement }) {
        if (!event.currentTarget.matches(':focus-visible')) {
            picked = null;
        }
    }

    function spoken(i: number) {
        const { label, value, previous } = points[i] ?? points[0];

        return [
            `${label}: ${format(value)} ${unit}`,
            previous !== undefined && `${previousLabel}: ${format(previous)}`,
        ]
            .filter(Boolean)
            .join(', ');
    }
</script>

<section
    bind:this={ref}
    data-tlxk="dashboard-chart"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-6xl p-4 sm:p-6', className)}
>
    <Card.Root class="gap-0 text-base @3xl:[--card-spacing:--spacing(7)]">
        <Card.Header
            class="flex flex-wrap items-start justify-between gap-x-8 gap-y-4"
        >
            <div>
                <Heading as="h2" id="{uid}-title" class="mb-0 text-xl">
                    {title}
                </Heading>
                {#if points.length}
                    <p
                        aria-live="polite"
                        class="mt-2 flex flex-wrap items-baseline gap-x-2"
                    >
                        <span
                            class="font-heading text-4xl font-semibold tracking-tight tabular-nums"
                        >
                            {format(sum(shown.values))}
                        </span>
                        <span class="text-sm text-muted-foreground">
                            {unit}{shown.note ? `, ${shown.note}` : ''}
                        </span>
                    </p>
                {/if}
            </div>
            {#if periods.length > 1}
                <SegmentedControl
                    label={periodLabel}
                    options={periods.map(({ label }) => ({
                        value: label,
                        label,
                    }))}
                    bind:value={
                        () => period,
                        (next) => {
                            period = next ?? period;
                            picked = null;
                        }
                    }
                />
            {/if}
        </Card.Header>

        {#if points.length}<Card.Content class="mt-8">
                <div
                    class=" grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 text-xs text-muted-foreground tabular-nums"
                >
                    <div
                        aria-hidden="true"
                        class="flex h-64 flex-col-reverse justify-between text-end"
                    >
                        {#each ticks as tick (tick)}
                            <span class="h-0 leading-0">{format(tick)}</span>
                        {/each}
                    </div>

                    <div
                        data-tlxk="dashboard-chart-plot"
                        class="relative mx-3 h-64 rounded-sm has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
                    >
                        <div
                            aria-hidden="true"
                            class="absolute -inset-x-3 inset-y-0 flex flex-col-reverse justify-between"
                        >
                            {#each ticks as tick (tick)}
                                <span
                                    class="h-0 border-t border-foreground/10 first:border-foreground/25"
                                ></span>
                            {/each}
                        </div>
                        <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            fill="none"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="absolute inset-0 size-full overflow-visible *:[vector-effect:non-scaling-stroke] motion-safe:*:transition-[d] motion-safe:*:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:*:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                        >
                            {#if points.length > 1}
                                {const line = $derived(shape(shown.values))}
                                <path
                                    d="{line}V100H0Z"
                                    style:d="path('{line}V100H0Z')"
                                    class="fill-primary/10"
                                />
                                {#if compares}
                                    {const before = $derived(
                                        shape(
                                            points.map(
                                                ({ previous }) => previous ?? 0,
                                            ),
                                        ),
                                    )}
                                    <path
                                        d={before}
                                        style:d="path('{before}')"
                                        stroke-dasharray="1 5"
                                        class="stroke-foreground/35"
                                    />
                                {/if}
                                <path
                                    d={line}
                                    style:d="path('{line}')"
                                    class="stroke-[var(--primary-text,var(--primary))]"
                                />
                            {/if}
                        </svg>

                        {#if active !== null}
                            <div
                                aria-hidden="true"
                                data-tlxk="dashboard-chart-reading"
                                style:left="{across(active)}%"
                                style:--top="{up(points[active].value)}%"
                                class="pointer-events-none absolute inset-y-0 w-0 before:absolute before:inset-y-0 before:-left-px before:w-px before:bg-foreground/40 after:absolute after:top-(--top) after:size-2.5 after:-translate-1/2 after:rounded-full after:bg-[var(--primary-text,var(--primary))] after:ring-2 after:ring-card"
                            >
                                <p
                                    data-side={across(active) > 50
                                        ? 'start'
                                        : 'end'}
                                    class="absolute top-0 left-3 grid w-max grid-cols-[auto_auto] gap-x-4 gap-y-1 rounded-lg border bg-popover px-3 py-2 text-popover-foreground shadow-lg shadow-black/5 data-[side=start]:right-3 data-[side=start]:left-auto dark:shadow-black/40"
                                >
                                    <span class="col-span-2 font-medium">
                                        {points[active].label}
                                    </span>
                                    <span class="text-muted-foreground">
                                        {currentLabel}
                                    </span>
                                    <span class="text-end font-medium">
                                        {format(points[active].value)}
                                    </span>
                                    {#if points[active].previous !== undefined}
                                        <span class="text-muted-foreground">
                                            {previousLabel}
                                        </span>
                                        <span class="text-end">
                                            {format(points[active].previous)}
                                        </span>
                                    {/if}
                                </p>
                            </div>
                        {/if}

                        {#if points.length > 1}
                            <input
                                type="range"
                                min="0"
                                max={points.length - 1}
                                step="1"
                                aria-label={pointLabel}
                                aria-valuetext={spoken(active ?? 0)}
                                bind:value={
                                    () => active ?? 0, (next) => (picked = next)
                                }
                                onfocus={(event) => {
                                    if (
                                        event.currentTarget.matches(
                                            ':focus-visible',
                                        )
                                    ) {
                                        picked ??= 0;
                                    }
                                }}
                                onblur={() => (picked = null)}
                                onpointermove={read}
                                onpointerdown={read}
                                onpointerleave={leave}
                                class="absolute inset-0 size-full cursor-crosshair touch-pan-y appearance-none opacity-0"
                            />
                        {/if}
                    </div>

                    <div
                        aria-hidden="true"
                        data-dense={points.length > 7 ? '' : undefined}
                        class="group/labels relative col-start-2 mx-3 mt-3 h-4"
                    >
                        {#each points as point, i (i)}
                            {#if i % Math.ceil(points.length / 7) === 0}
                                <span
                                    style:left="{across(i)}%"
                                    class="absolute -translate-x-1/2 whitespace-nowrap group-data-dense/labels:even:hidden @2xl:group-data-dense/labels:even:inline"
                                >
                                    {point.label}
                                </span>
                            {/if}
                        {/each}
                    </div>
                </div>
            </Card.Content><Card.Footer
                class="mt-6 flex-wrap items-start justify-between gap-x-8 gap-y-3 text-sm text-muted-foreground"
            >
                <details class="group/table min-w-0 flex-1 basis-60">
                    <summary
                        class="inline-flex cursor-pointer items-center gap-1.5 rounded-sm outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="size-4 transition-[rotate] duration-200 group-open/table:rotate-90"
                        >
                            <path d="m9 6 6 6-6 6" />
                        </svg>
                        {tableLabel}
                    </summary>
                    <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
                    <div
                        role="region"
                        tabindex="0"
                        aria-labelledby="{uid}-title"
                        class="mt-4 max-h-72 max-w-md overflow-y-auto rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        <Table.Root class="tabular-nums">
                            <Table.Header>
                                <Table.Row>
                                    <Table.Head scope="col">
                                        {shown.label}
                                    </Table.Head>
                                    <Table.Head scope="col" class="text-end">
                                        {currentLabel}
                                    </Table.Head>
                                    {#if compares}<Table.Head
                                            scope="col"
                                            class="text-end"
                                        >
                                            {previousLabel}
                                        </Table.Head>{/if}
                                </Table.Row>
                            </Table.Header><Table.Body>
                                {#each points as point, i (i)}<Table.Row>
                                        <Table.Head
                                            scope="row"
                                            class="h-auto font-normal"
                                        >
                                            {point.label}
                                        </Table.Head>
                                        <Table.Cell
                                            class="py-2 text-end text-foreground"
                                        >
                                            {format(point.value)}
                                        </Table.Cell>
                                        {#if compares}<Table.Cell
                                                class="py-2 text-end"
                                            >
                                                {point.previous === undefined
                                                    ? ''
                                                    : format(point.previous)}
                                            </Table.Cell>{/if}
                                    </Table.Row>{/each}
                            </Table.Body>
                        </Table.Root>
                    </div>
                </details>
                {#if compares}
                    <p aria-hidden="true" class="flex gap-5">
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
            </Card.Footer>
        {/if}
    </Card.Root>
</section>
