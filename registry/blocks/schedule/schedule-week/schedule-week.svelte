<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScheduleWeekSession = {
        time: string;
        title: string;
        kind: string;
        detail?: string;
        href?: string;
    };

    export type ScheduleWeekDay = {
        day: string;
        sessions: ScheduleWeekSession[];
    };

    export type ScheduleWeekProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        days?: ScheduleWeekDay[];
        filterLabel?: string;
        allLabel?: string;
        emptyLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Classes',
        title = 'Your week on the wall',
        description = 'Every class runs weekly. Come to a first one without signing up.',
        days = [
            { day: 'Monday', sessions: [] },
            {
                day: 'Tuesday',
                sessions: [
                    {
                        time: '17:00',
                        title: 'First steps',
                        kind: 'Beginners',
                        detail: '90 min, Ida',
                    },
                    {
                        time: '19:00',
                        title: 'Finger strength',
                        kind: 'Training',
                        detail: '60 min, Amir',
                    },
                ],
            },
            {
                day: 'Wednesday',
                sessions: [
                    {
                        time: '07:00',
                        title: 'Early birds',
                        kind: 'Training',
                        detail: '60 min, Tess',
                    },
                    {
                        time: '16:00',
                        title: 'Little goats',
                        kind: 'Kids',
                        detail: 'Ages 5 to 8, Noor',
                    },
                ],
            },
            {
                day: 'Thursday',
                sessions: [
                    {
                        time: '16:00',
                        title: 'Big goats',
                        kind: 'Kids',
                        detail: 'Ages 9 to 13, Noor',
                    },
                    {
                        time: '18:00',
                        title: 'Lead climbing',
                        kind: 'Training',
                        detail: '120 min, Amir',
                    },
                ],
            },
            {
                day: 'Friday',
                sessions: [
                    {
                        time: '17:00',
                        title: 'First steps',
                        kind: 'Beginners',
                        detail: '90 min, Tess',
                    },
                ],
            },
            {
                day: 'Saturday',
                sessions: [
                    {
                        time: '10:00',
                        title: 'Family rope',
                        kind: 'Kids',
                        detail: 'With a parent, Ida',
                    },
                    {
                        time: '13:00',
                        title: 'Belay check',
                        kind: 'Beginners',
                        detail: '45 min, Amir',
                    },
                    {
                        time: '15:00',
                        title: 'Technique lab',
                        kind: 'Training',
                        detail: '90 min, Tess',
                    },
                ],
            },
            {
                day: 'Sunday',
                sessions: [
                    {
                        time: '11:00',
                        title: 'First steps',
                        kind: 'Beginners',
                        detail: '90 min, Noor',
                    },
                ],
            },
        ],
        filterLabel = 'Show classes',
        allLabel = 'All',
        emptyLabel = 'No classes',
        class: className,
        ...restProps
    }: ScheduleWeekProps = $props();

    const id = $props.id();

    const hide = [
        'group-has-[[data-pick=k0]:checked]/week:hidden',
        'group-has-[[data-pick=k1]:checked]/week:hidden',
        'group-has-[[data-pick=k2]:checked]/week:hidden',
        'group-has-[[data-pick=k3]:checked]/week:hidden',
        'group-has-[[data-pick=k4]:checked]/week:hidden',
        'group-has-[[data-pick=k5]:checked]/week:hidden',
    ];
    const show = [
        'group-has-[[data-pick=k0]:checked]/week:block',
        'group-has-[[data-pick=k1]:checked]/week:block',
        'group-has-[[data-pick=k2]:checked]/week:block',
        'group-has-[[data-pick=k3]:checked]/week:block',
        'group-has-[[data-pick=k4]:checked]/week:block',
        'group-has-[[data-pick=k5]:checked]/week:block',
    ];
    const marks = [
        'bg-primary',
        'border-2 border-foreground',
        'bg-foreground',
        'border-2 border-primary',
        'bg-muted-foreground',
        'border-2 border-muted-foreground',
    ];

    const kinds = $derived(
        [
            ...new Set(
                days.flatMap(({ sessions }) =>
                    sessions.map(({ kind }) => kind),
                ),
            ),
        ].slice(0, hide.length),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="schedule-week"
    {...restProps}
    class={cn(
        'group/week mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24',
        className,
    )}
>
    <div class="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
        <div class="max-w-2xl">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            {#if description}
                <p class="mt-4 text-lg text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>
        <fieldset>
            <legend class="sr-only">{filterLabel}</legend>
            <div class="flex flex-wrap gap-2">
                {#each [allLabel, ...kinds] as kind, k (k)}
                    <label
                        class="flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors hover:border-foreground/40 has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
                    >
                        <input
                            type="radio"
                            name="{id}-kind"
                            checked={k === 0}
                            data-pick={k === 0 ? 'all' : `k${k - 1}`}
                            class="sr-only"
                        />
                        {kind}
                    </label>
                {/each}
            </div>
        </fieldset>
    </div>

    <ol
        class="mt-12 grid gap-x-3 gap-y-8 md:grid-cols-[repeat(auto-fit,minmax(8.5rem,1fr))]"
    >
        {#each days as { day, sessions }, d (d)}
            <li data-tlxk="schedule-week-day" class="min-w-0">
                <Heading
                    as="h3"
                    class="mb-0 border-b pb-3 text-sm font-semibold"
                >
                    {day}
                </Heading>
                <ul role="list" class="mt-3 grid gap-2">
                    {#each [...sessions].sort( (a, b) => a.time.localeCompare(b.time) ) as session, i (i)}
                        <li
                            class={cn(
                                'relative grid grid-cols-[3.5rem_1fr] gap-x-3 rounded-[calc(var(--radius)*1.4)] bg-muted p-3 transition-[opacity,translate] duration-300 motion-safe:starting:translate-y-2 starting:opacity-0 md:block',
                                session.href &&
                                    'hover:bg-foreground/10 has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50',
                                kinds.map(
                                    (kind, k) =>
                                        kind !== session.kind && hide[k],
                                ),
                            )}
                        >
                            <p
                                class="text-sm font-medium tabular-nums md:text-xs md:text-muted-foreground"
                            >
                                {session.time}
                            </p>
                            <div class="min-w-0 md:mt-1">
                                <p class="font-medium text-pretty">
                                    {#if session.href}
                                        <a
                                            href={session.href}
                                            class="outline-none after:absolute after:inset-0"
                                        >
                                            {session.title}
                                        </a>
                                    {:else}
                                        {session.title}
                                    {/if}
                                </p>
                                {#if session.detail}
                                    <p
                                        class="mt-0.5 text-sm text-muted-foreground md:text-xs"
                                    >
                                        {session.detail}
                                    </p>
                                {/if}
                                <p
                                    class="mt-2 flex items-center gap-1.5 text-xs"
                                >
                                    <span
                                        aria-hidden="true"
                                        class={cn(
                                            'size-2 rounded-full',
                                            marks[
                                                kinds.indexOf(session.kind)
                                            ] ?? marks[4],
                                        )}
                                    ></span>
                                    {session.kind}
                                </p>
                            </div>
                        </li>
                    {/each}
                    <li
                        class={cn(
                            'py-2 text-sm text-muted-foreground',
                            sessions.length && 'hidden',
                            kinds.map(
                                (kind, k) =>
                                    !sessions.some(
                                        (session) => session.kind === kind,
                                    ) && show[k],
                            ),
                        )}
                    >
                        {emptyLabel}
                    </li>
                </ul>
            </li>
        {/each}
    </ol>
</section>
