<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { OpeningDay, OpeningException } from './opening-hours';

    export type ScheduleHoursProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        timeZone?: string;
        days?: OpeningDay[];
        exceptionsLabel?: string;
        exceptions?: OpeningException[];
        openLabel?: string;
        untilLabel?: string;
        closedLabel?: string;
        nextLabel?: string;
        todayLabel?: string;
        closedDayLabel?: string;
    };
</script>

<script lang="ts">
    import { onMount } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import {
        openingStatus,
        spanMinutes,
        type OpeningStatus,
    } from './opening-hours';

    let {
        ref = $bindable(null),
        eyebrow = 'Opening hours',
        title = 'The wall is open every day but Monday',
        description = 'Last entry is one hour before closing. Shoes, belts and chalk can be rented at the desk.',
        timeZone = 'Europe/Oslo',
        days = [
            { day: 'Monday', hours: [] },
            { day: 'Tuesday', hours: [{ from: '10:00', to: '22:00' }] },
            {
                day: 'Wednesday',
                hours: [
                    { from: '07:00', to: '09:30' },
                    { from: '12:00', to: '22:00' },
                ],
            },
            { day: 'Thursday', hours: [{ from: '10:00', to: '22:00' }] },
            {
                day: 'Friday',
                hours: [
                    { from: '07:00', to: '09:30' },
                    { from: '12:00', to: '23:00' },
                ],
            },
            { day: 'Saturday', hours: [{ from: '09:00', to: '20:00' }] },
            { day: 'Sunday', hours: [{ from: '09:00', to: '18:00' }] },
        ],
        exceptionsLabel = 'Different on these days',
        exceptions = [
            {
                label: 'December 24 to 26',
                hours: 'Closed',
                from: '2026-12-24',
                to: '2026-12-26',
            },
            {
                label: 'December 31',
                hours: '09:00 to 14:00',
                from: '2026-12-31',
            },
        ],
        openLabel = 'Open now',
        untilLabel = 'until',
        closedLabel = 'Closed now',
        nextLabel = 'opens',
        todayLabel = 'Today',
        closedDayLabel = 'Closed',
        class: className,
        ...restProps
    }: ScheduleHoursProps = $props();

    let now = $state.raw<Date | null>(null);

    const status: OpeningStatus | null = $derived(
        now && openingStatus(days, now, timeZone, exceptions),
    );

    const statusDetail = $derived.by(() => {
        if (status?.exception) {
            return status.exception;
        }

        if (status?.until) {
            return `${untilLabel} ${status.until}`;
        }

        if (!status?.next) {
            return '';
        }

        const { day, from } = status.next;

        return [nextLabel, day !== status.today && days[day].day, from]
            .filter(Boolean)
            .join(' ');
    });

    const percent = (minutes: number) => `${(minutes / 1440) * 100}%`;

    onMount(() => {
        now = new Date();

        const timer = setInterval(() => (now = new Date()), 30_000);

        return () => clearInterval(timer);
    });
</script>

<section
    bind:this={ref}
    data-tlxk="schedule-hours"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <p class="mt-8 min-h-6 font-medium">
            {#if status}
                <span
                    aria-hidden="true"
                    class={cn(
                        'me-2 inline-block size-2.5 rounded-full',
                        status.open
                            ? 'bg-primary'
                            : 'border-2 border-muted-foreground',
                    )}
                ></span>{status?.exception
                    ? todayLabel
                    : status?.open
                      ? openLabel
                      : closedLabel}
                <span class="font-normal text-muted-foreground">
                    {statusDetail}
                </span>
            {/if}
        </p>
        {#if exceptions.length}
            <Heading as="h3" class="mt-10 mb-0 text-sm font-medium">
                {exceptionsLabel}
            </Heading>
            <dl class="mt-3 max-w-sm text-sm">
                {#each exceptions as exception, i (i)}
                    <div
                        class="flex justify-between gap-6 border-t py-2.5 last:border-b"
                    >
                        <dt>{exception.label}</dt>
                        <dd class="text-muted-foreground tabular-nums">
                            {exception.hours}
                        </dd>
                    </div>
                {/each}
            </dl>
        {/if}
    </div>

    <dl class="self-center">
        {#each days as { day, hours }, i (i)}
            {const today = $derived(status?.today === i)}
            <div
                data-tlxk="schedule-hours-day"
                aria-current={today ? 'date' : undefined}
                class="group/day grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2.5 py-3.5"
            >
                <dt
                    class="text-muted-foreground group-aria-[current=date]/day:font-semibold group-aria-[current=date]/day:text-foreground"
                >
                    {day}
                </dt>
                <dd
                    class="flex flex-wrap justify-end gap-x-4 tabular-nums group-aria-[current=date]/day:font-semibold"
                >
                    {#if today && status?.exception}
                        <span>{status.exception}</span>
                    {:else}
                        {#each hours as { from, to }, k (k)}
                            <span>{from} – {to}</span>
                        {:else}
                            <span class="text-muted-foreground">
                                {closedDayLabel}
                            </span>
                        {/each}
                    {/if}
                </dd>
                <dd
                    aria-hidden="true"
                    class="relative col-span-2 h-2 rounded-full bg-muted"
                >
                    {#each today && status?.exception ? [] : hours as span, k (k)}
                        {const [start, end] = $derived(spanMinutes(span))}
                        {#if end > start}
                            <span
                                style:left={percent(start)}
                                style:right={percent(
                                    1440 - Math.min(end, 1440),
                                )}
                                class="absolute inset-y-0 rounded-full bg-foreground/25 group-aria-[current=date]/day:bg-primary"
                            ></span>
                        {/if}
                    {/each}
                    {#if today && status}
                        <span
                            style:left={percent(status.minute)}
                            class="absolute -inset-y-1.5 w-0.5 -translate-x-1/2 rounded-full bg-foreground ring-2 ring-background"
                        ></span>
                    {/if}
                </dd>
            </div>
        {/each}
    </dl>
</section>
