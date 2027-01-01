<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DashboardHoursRow = { day: string; values: number[] };

    export type DashboardHoursProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        hours?: string[];
        rows?: DashboardHoursRow[];
        unit?: string;
        dayLabel?: string;
        peakLabel?: string;
        quietLabel?: string;
        closedLabel?: string;
        formatHour?: (hour: string) => string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import * as Card from '@/components/ui/card';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'When the library is full',
        description = 'Average visits per hour over the last eight weeks.',
        hours = ['9', '10', '11', '12', '13', '14', '15', '16', '17', '18'],
        rows = [
            {
                day: 'Monday',
                values: [12, 18, 22, 19, 14, 21, 38, 44, 36, 20],
            },
            {
                day: 'Tuesday',
                values: [14, 24, 31, 22, 16, 24, 42, 51, 40, 26],
            },
            {
                day: 'Wednesday',
                values: [11, 20, 26, 24, 18, 33, 56, 58, 41, 22],
            },
            {
                day: 'Thursday',
                values: [13, 21, 25, 20, 15, 23, 40, 47, 52, 44],
            },
            {
                day: 'Friday',
                values: [16, 27, 34, 28, 21, 29, 45, 49, 31, 15],
            },
            {
                day: 'Saturday',
                values: [34, 61, 86, 78, 55, 48, 39, 24, 0, 0],
            },
        ],
        unit = 'visits',
        dayLabel = 'Day',
        peakLabel = 'Busiest',
        quietLabel = 'Quietest',
        closedLabel = 'Closed',
        formatHour = (hour) => `${hour}:00`,
        class: className,
        ...restProps
    }: DashboardHoursProps = $props();

    const uid = $props.id();

    const cells = $derived(
        rows
            .flatMap(({ day, values }) =>
                values.map((value, i) => ({ day, hour: hours[i], value })),
            )
            .filter(({ value }) => value > 0)
            .sort((a, b) => b.value - a.value),
    );
    const peak = $derived(cells[0]);
</script>

{#snippet extreme(label: string, cell: (typeof cells)[number])}
    <div>
        <dt class="text-sm text-muted-foreground">{label}</dt>
        <dd
            class="mt-0.5 font-heading text-lg font-semibold tracking-tight tabular-nums"
        >
            {cell.day}, {formatHour(cell.hour)}
            <span
                class="ms-1 font-sans text-sm font-normal tracking-normal text-muted-foreground"
            >
                {cell.value}
                {unit}
            </span>
        </dd>
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="dashboard-hours"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-6xl p-4 sm:p-6', className)}
>
    <Card.Root
        class="overflow-visible [--card-spacing:--spacing(4)] @3xl:[--card-spacing:--spacing(7)]"
    >
        <Card.Header
            class="flex flex-wrap items-start justify-between gap-x-10 gap-y-4"
        >
            <div>
                <Heading as="h2" id="{uid}-title" class="mb-0 text-xl">
                    {title}
                </Heading>
                {#if description}
                    <Card.Description class="mt-1">
                        {description}
                    </Card.Description>
                {/if}
            </div>
            {#if peak}
                <dl class="flex flex-wrap gap-x-10 gap-y-3">
                    {@render extreme(peakLabel, peak)}
                    {@render extreme(quietLabel, cells[cells.length - 1])}
                </dl>
            {/if}
        </Card.Header><Card.Content>
            <table
                aria-labelledby="{uid}-title"
                class="w-full table-fixed border-separate border-spacing-0 text-sm tabular-nums"
            >
                <thead>
                    <tr class="text-muted-foreground">
                        <th scope="col" class="w-10 @2xl:w-28">
                            <span class="sr-only">{dayLabel}</span>
                        </th>
                        {#each hours as hour (hour)}
                            <th
                                scope="col"
                                class="pb-2 text-xs font-normal @2xl:text-sm"
                            >
                                {hour}
                            </th>
                        {/each}
                    </tr>
                </thead>
                <tbody>
                    {#each rows as row (row.day)}
                        <tr class="group/row">
                            <th
                                scope="row"
                                class="pe-3 text-start font-normal text-muted-foreground transition-colors group-hover/row:text-foreground"
                            >
                                <span class="@2xl:hidden" aria-hidden="true">
                                    {row.day.slice(0, 2)}
                                </span>
                                <span class="sr-only @2xl:not-sr-only">
                                    {row.day}
                                </span>
                            </th>
                            {#each row.values as value, v (v)}
                                <td
                                    data-tlxk="dashboard-hours-cell"
                                    data-peak={row.day === peak?.day &&
                                    hours[v] === peak.hour
                                        ? ''
                                        : undefined}
                                    style:--size={peak
                                        ? Math.sqrt(value / peak.value).toFixed(
                                              3,
                                          )
                                        : 0}
                                    class="group/cell relative h-9 p-0 before:absolute before:inset-0 before:bg-primary/55 before:mask-[radial-gradient(circle_closest-side,#000_calc(100%*var(--size)-1px),transparent_calc(100%*var(--size)))] before:transition-colors hover:before:bg-primary data-peak:before:bg-primary @2xl:h-12"
                                >
                                    {#if value > 0}
                                        <span
                                            class="sr-only z-1 rounded-lg border bg-popover text-popover-foreground shadow-lg shadow-black/5 group-hover/cell:not-sr-only group-hover/cell:pointer-events-none group-hover/cell:absolute group-hover/cell:bottom-full group-hover/cell:left-1/2 group-hover/cell:-translate-x-1/2 group-hover/cell:px-3 group-hover/cell:py-1.5 group-hover/cell:whitespace-nowrap dark:shadow-black/40"
                                        >
                                            {value}
                                            {unit}
                                        </span>
                                    {:else}
                                        <span
                                            class="grid place-items-center after:h-px after:w-2 after:bg-foreground/30"
                                        >
                                            <span class="sr-only">
                                                {closedLabel}
                                            </span>
                                        </span>
                                    {/if}
                                </td>
                            {/each}
                        </tr>
                    {/each}
                </tbody>
            </table>
        </Card.Content>
    </Card.Root>
</section>
