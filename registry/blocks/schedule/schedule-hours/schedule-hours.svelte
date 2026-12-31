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
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <p
            data-tlxk="schedule-hours-status"
            data-ready={status ? '' : undefined}
            data-open={status?.open && !status.exception ? '' : undefined}
            class="group/status mt-8 grid min-h-24 content-center rounded-[calc(var(--radius)*2)] px-6 py-5 data-ready:bg-muted"
        >
            {#if status}
                <span
                    class="flex items-center gap-3 font-heading text-2xl font-semibold before:size-3 before:shrink-0 before:rounded-full before:border-2 before:border-muted-foreground group-data-open/status:before:border-primary group-data-open/status:before:bg-primary"
                >
                    {status.exception
                        ? todayLabel
                        : status.open
                          ? openLabel
                          : closedLabel}
                </span>
                <span class="ps-6 text-muted-foreground">{statusDetail}</span>
            {/if}
        </p>
        {#if exceptions.length}
            <Heading as="h3" class="mt-10 mb-0 text-lg">
                {exceptionsLabel}
            </Heading>
            <dl class="mt-3">
                {#each exceptions as exception, i (i)}
                    <div
                        class="flex justify-between gap-6 border-t py-3 last:border-b"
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

    <div class="self-center">
        <dl>
            {#each days as { day, hours }, i (i)}
                {const today = $derived(status?.today === i)}
                <div
                    data-tlxk="schedule-hours-day"
                    aria-current={today ? 'date' : undefined}
                    class="group/day grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-3 rounded-[calc(var(--radius)*2)] px-4 py-4 aria-[current=date]:bg-muted sm:px-6"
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
                        class="relative col-span-2 h-3 rounded-full bg-muted group-aria-[current=date]/day:bg-background"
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
                                class="absolute -inset-y-1.5 w-1 -translate-x-1/2 rounded-full bg-foreground ring-3 ring-muted motion-safe:transition-[left] motion-safe:duration-[calc(900ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:starting:left-0!"
                            ></span>
                        {/if}
                    </dd>
                </div>
            {/each}
        </dl>
        <p
            aria-hidden="true"
            class="mx-4 mt-1 grid grid-cols-4 text-sm text-muted-foreground tabular-nums sm:mx-6"
        >
            {#each ['00', '06', '12', '18'] as hour (hour)}
                <span class="border-s ps-1.5 last:border-e">{hour}</span>
            {/each}
        </p>
    </div>
</section>
