<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamTimezonesPlace = {
        city: string;
        offset: number;
        timeZone?: string;
        people: { name: string; initials: string }[];
    };

    export type TeamTimezonesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        places?: TeamTimezonesPlace[];
        start?: number;
        end?: number;
        timeLabel?: string;
        workingLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Where we are',
        title = 'Someone is always awake',
        description = 'The team is spread across time zones, so a question sent at night is often answered by morning.',
        places = [
            {
                city: 'Mexico City',
                offset: -6,
                timeZone: 'America/Mexico_City',
                people: [{ name: 'Tomás Reyes', initials: 'TR' }],
            },
            {
                city: 'Lisbon',
                offset: 0,
                timeZone: 'Europe/Lisbon',
                people: [
                    { name: 'Lena Fischer', initials: 'LF' },
                    { name: 'Sam Okafor', initials: 'SO' },
                ],
            },
            {
                city: 'Utrecht',
                offset: 1,
                timeZone: 'Europe/Amsterdam',
                people: [
                    { name: 'Mara Lindqvist', initials: 'ML' },
                    { name: 'Jonas Weber', initials: 'JW' },
                    { name: 'Kofi Mensah', initials: 'KM' },
                ],
            },
            {
                city: 'Bengaluru',
                offset: 5.5,
                timeZone: 'Asia/Kolkata',
                people: [{ name: 'Priya Nair', initials: 'PN' }],
            },
            {
                city: 'Osaka',
                offset: 9,
                timeZone: 'Asia/Tokyo',
                people: [{ name: 'Aiko Tanaka', initials: 'AT' }],
            },
        ],
        start = 9,
        end = 18,
        timeLabel = 'your time',
        workingLabel = 'at work',
        class: className,
        ...restProps
    }: TeamTimezonesProps = $props();

    const uid = $props.id();

    let zone = $state<number>();
    let at = $state(12);

    const rows = $derived(
        places
            .map((place) => {
                const offset =
                    zone !== undefined && place.timeZone
                        ? offsetOf(place.timeZone)
                        : place.offset;
                const from = wrap(start - offset + (zone ?? 0));
                const bands = [from, from - 24]
                    .filter((left) => left + end - start > 0)
                    .map((left) => ({
                        left,
                        done: (at - left) / (end - start),
                    }));

                return {
                    ...place,
                    offset,
                    bands,
                    local: wrap(at - (zone ?? 0) + offset),
                    working: bands.some(({ done }) => isWorking(done)),
                };
            })
            .sort((a, b) => b.offset - a.offset),
    );

    const working = $derived(
        rows.reduce(
            (sum, row) => sum + (row.working ? row.people.length : 0),
            0,
        ),
    );

    function isWorking(done: number): boolean {
        return zone !== undefined && done >= 0 && done < 1;
    }

    function wrap(hour: number): number {
        return ((hour % 24) + 24) % 24;
    }

    function offsetOf(timeZone: string): number {
        const now = new Date();
        const [there, utc] = [timeZone, 'UTC'].map((name) =>
            Date.parse(now.toLocaleString('en-US', { timeZone: name })),
        );

        return (there - utc) / 3_600_000;
    }

    function clock(hour: number): string {
        return new Date(
            2000,
            0,
            1,
            0,
            Math.round(hour * 60),
        ).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    }

    function utc(offset: number): string {
        const minutes = Math.round((Math.abs(offset) % 1) * 60);

        return `UTC${offset < 0 ? '−' : '+'}${Math.floor(Math.abs(offset))}${minutes ? `:${String(minutes).padStart(2, '0')}` : ''}`;
    }

    function useVisitorTime() {
        const now = new Date();

        zone = -now.getTimezoneOffset() / 60;
        at = Math.floor(now.getHours() * 4 + now.getMinutes() / 15) / 4;
    }
</script>

<section
    bind:this={ref}
    data-tlxk="team-timezones"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <div class="max-w-2xl">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            {#if description}
                <p class="mt-4 text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>
        <p
            class={cn(
                'flex items-baseline gap-2 text-muted-foreground',
                zone === undefined && 'invisible',
            )}
        >
            <span
                class="font-heading text-5xl font-semibold text-foreground tabular-nums"
            >
                {working}
            </span>
            {workingLabel}
        </p>
    </div>

    <div
        {@attach useVisitorTime}
        style:--at="{(at / 24) * 100}%"
        class="relative mt-20"
    >
        <ol class="grid gap-8 md:gap-0">
            {#each rows as row (row.city)}
                <li
                    data-tlxk="team-timezones-place"
                    data-working={row.working ? '' : undefined}
                    class="group/place grid gap-3 md:grid-cols-[18rem_1fr] md:items-center md:gap-8 md:py-5"
                >
                    <div>
                        <div class="flex items-center gap-4">
                            <ul
                                role="list"
                                aria-hidden="true"
                                class="order-last ms-auto flex -space-x-2"
                            >
                                {#each row.people as person (person.name)}
                                    <li
                                        class="grid size-9 place-items-center rounded-full bg-muted text-xs font-semibold text-muted-foreground ring-2 ring-background transition-colors duration-500 group-data-working/place:bg-primary group-data-working/place:text-primary-foreground motion-reduce:transition-none"
                                    >
                                        {person.initials}
                                    </li>
                                {/each}
                            </ul>
                            <div>
                                <Heading
                                    as="h3"
                                    class="mb-0 text-lg font-semibold tracking-tight"
                                >
                                    {row.city}
                                </Heading>
                                <p class="text-muted-foreground tabular-nums">
                                    {zone === undefined
                                        ? utc(row.offset)
                                        : clock(row.local)}
                                </p>
                            </div>
                        </div>
                        <p
                            class="mt-2 text-sm text-pretty text-muted-foreground transition-colors duration-500 group-data-working/place:text-foreground motion-reduce:transition-none"
                        >
                            {row.people.map(({ name }) => name).join(', ')}
                        </p>
                    </div>
                    <div
                        aria-hidden="true"
                        class={cn(
                            'relative h-10',
                            zone !== undefined &&
                                'after:absolute after:inset-y-0 after:left-(--at) after:w-0.5 after:-translate-x-1/2 after:bg-foreground md:after:-inset-y-10',
                        )}
                    >
                        <div
                            class="absolute inset-0 overflow-clip rounded-lg bg-muted"
                        >
                            {#each row.bands as band (band.left < 0)}
                                <span
                                    data-working={isWorking(band.done)
                                        ? ''
                                        : undefined}
                                    style:left="{(band.left / 24) * 100}%"
                                    style:width="{((end - start) / 24) * 100}%"
                                    style:--done="{Math.min(
                                        Math.max(band.done, 0),
                                        1,
                                    ) * 100}%"
                                    class="absolute inset-y-0 overflow-clip rounded-lg bg-foreground/12 transition-colors duration-500 data-working:bg-primary/25 before:absolute before:inset-y-0 before:left-0 before:w-(--done) before:bg-primary before:opacity-0 before:transition-opacity before:duration-500 data-working:before:opacity-100 motion-reduce:transition-none motion-reduce:before:transition-none"
                                ></span>
                            {/each}
                        </div>
                    </div>
                </li>
            {/each}
        </ol>
        <div class="mt-4 md:ms-80">
            <ul
                role="list"
                aria-hidden="true"
                class="flex justify-between text-sm text-muted-foreground tabular-nums"
            >
                {#each [0, 6, 12, 18, 24] as hour (hour)}
                    <li>{zone === undefined ? `${hour}:00` : clock(hour)}</li>
                {/each}
            </ul>
        </div>
        {#if zone !== undefined}
            <div class="absolute inset-0 md:left-80">
                <output
                    for="{uid}-time"
                    aria-live="off"
                    class="absolute bottom-full left-(--at) mb-3 -translate-x-(--at) rounded-full bg-foreground px-4 py-1.5 text-sm font-medium whitespace-nowrap text-background tabular-nums md:mb-2"
                >
                    {clock(at)}
                    {timeLabel}
                </output>
                <input
                    id="{uid}-time"
                    type="range"
                    min="0"
                    max="24"
                    step="0.25"
                    bind:value={at}
                    aria-label={timeLabel}
                    aria-valuetext="{clock(at)}, {working} {workingLabel}"
                    class="absolute inset-0 size-full cursor-ew-resize touch-pan-y appearance-none rounded-xl bg-transparent outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-moz-range-thumb]:w-0.5 [&::-moz-range-thumb]:opacity-0 [&::-webkit-slider-thumb]:h-full [&::-webkit-slider-thumb]:w-0.5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:opacity-0"
                />
            </div>
        {/if}
    </div>
</section>
