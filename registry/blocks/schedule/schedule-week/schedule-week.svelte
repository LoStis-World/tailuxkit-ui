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
        'group-has-[[data-pick=k0]:checked]/week:invisible group-has-[[data-pick=k0]:checked]/week:grid-rows-[0fr] group-has-[[data-pick=k0]:checked]/week:opacity-0',
        'group-has-[[data-pick=k1]:checked]/week:invisible group-has-[[data-pick=k1]:checked]/week:grid-rows-[0fr] group-has-[[data-pick=k1]:checked]/week:opacity-0',
        'group-has-[[data-pick=k2]:checked]/week:invisible group-has-[[data-pick=k2]:checked]/week:grid-rows-[0fr] group-has-[[data-pick=k2]:checked]/week:opacity-0',
        'group-has-[[data-pick=k3]:checked]/week:invisible group-has-[[data-pick=k3]:checked]/week:grid-rows-[0fr] group-has-[[data-pick=k3]:checked]/week:opacity-0',
        'group-has-[[data-pick=k4]:checked]/week:invisible group-has-[[data-pick=k4]:checked]/week:grid-rows-[0fr] group-has-[[data-pick=k4]:checked]/week:opacity-0',
        'group-has-[[data-pick=k5]:checked]/week:invisible group-has-[[data-pick=k5]:checked]/week:grid-rows-[0fr] group-has-[[data-pick=k5]:checked]/week:opacity-0',
    ];
    const show = [
        'group-has-[[data-pick=k0]:checked]/week:visible group-has-[[data-pick=k0]:checked]/week:grid-rows-[1fr] group-has-[[data-pick=k0]:checked]/week:opacity-100',
        'group-has-[[data-pick=k1]:checked]/week:visible group-has-[[data-pick=k1]:checked]/week:grid-rows-[1fr] group-has-[[data-pick=k1]:checked]/week:opacity-100',
        'group-has-[[data-pick=k2]:checked]/week:visible group-has-[[data-pick=k2]:checked]/week:grid-rows-[1fr] group-has-[[data-pick=k2]:checked]/week:opacity-100',
        'group-has-[[data-pick=k3]:checked]/week:visible group-has-[[data-pick=k3]:checked]/week:grid-rows-[1fr] group-has-[[data-pick=k3]:checked]/week:opacity-100',
        'group-has-[[data-pick=k4]:checked]/week:visible group-has-[[data-pick=k4]:checked]/week:grid-rows-[1fr] group-has-[[data-pick=k4]:checked]/week:opacity-100',
        'group-has-[[data-pick=k5]:checked]/week:visible group-has-[[data-pick=k5]:checked]/week:grid-rows-[1fr] group-has-[[data-pick=k5]:checked]/week:opacity-100',
    ];
    const fold =
        'grid motion-safe:transition-[grid-template-rows,opacity,visibility] motion-safe:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]';
    const marks = [
        'before:bg-primary',
        'before:border-2 before:border-foreground',
        'before:bg-foreground',
        'before:border-2 before:border-primary',
        'before:bg-muted-foreground',
        'before:border-2 before:border-muted-foreground',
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
        'group/week mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28',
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
                <p class="mt-4 text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>
        <fieldset
            class="relative isolate rounded-3xl bg-muted p-1 [anchor-scope:--schedule-week] before:absolute before:top-[anchor(--schedule-week_top,0px)] before:left-[anchor(--schedule-week_left,0px)] before:-z-1 before:hidden before:h-[anchor-size(--schedule-week_height,0px)] before:w-[anchor-size(--schedule-week_width,0px)] before:rounded-full before:bg-foreground supports-[anchor-scope:--a]:before:block motion-safe:before:transition-[top,left,width] motion-safe:before:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
        >
            <legend class="sr-only">{filterLabel}</legend>
            <div class="flex flex-wrap">
                {#each [allLabel, ...kinds] as kind, k (k)}
                    <label
                        class="flex min-h-11 cursor-pointer items-center rounded-full px-4 font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground has-checked:text-background has-checked:[anchor-name:--schedule-week] has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 not-supports-[anchor-scope:--a]:has-checked:bg-foreground sm:px-5"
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

    <ol role="list" class="mt-12 border-b sm:mt-16">
        {#each days as { day, sessions }, d (d)}
            <li
                data-tlxk="schedule-week-day"
                class="grid gap-x-8 gap-y-2 border-t py-5 md:grid-cols-[12rem_minmax(0,1fr)]"
            >
                <Heading as="h3" class="mb-0 py-2 text-2xl">{day}</Heading>
                <ul role="list">
                    {#each [...sessions].sort( (a, b) => a.time.localeCompare(b.time) ) as session, i (i)}
                        <li
                            data-tlxk="schedule-week-session"
                            class={cn(
                                fold,
                                'grid-rows-[1fr]',
                                kinds.map(
                                    (kind, k) =>
                                        kind !== session.kind && hide[k],
                                ),
                            )}
                        >
                            <div class="min-h-0 overflow-clip">
                                <div
                                    class={cn(
                                        'relative grid grid-cols-[4rem_minmax(0,1fr)] items-baseline gap-x-4 rounded-[calc(var(--radius)*1.4)] py-3 md:grid-cols-[4rem_minmax(0,1fr)_8rem] lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1fr)_8rem] md:px-4',
                                        session.href &&
                                            'transition-colors hover:bg-muted has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50 has-[a:focus-visible]:ring-inset',
                                    )}
                                >
                                    <p
                                        class="text-muted-foreground tabular-nums"
                                    >
                                        {session.time}
                                    </p>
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
                                            class="col-start-2 text-muted-foreground lg:col-start-3"
                                        >
                                            {session.detail}
                                        </p>
                                    {/if}
                                    <p
                                        class={cn(
                                            'col-start-2 mt-1 flex items-center gap-2 before:size-2.5 before:shrink-0 before:rounded-full md:col-start-3 md:row-start-1 md:mt-0 lg:col-start-4',
                                            marks[
                                                kinds.indexOf(session.kind)
                                            ] ?? marks[4],
                                        )}
                                    >
                                        {session.kind}
                                    </p>
                                </div>
                            </div>
                        </li>
                    {/each}
                    <li
                        class={cn(
                            fold,
                            sessions.length
                                ? 'invisible grid-rows-[0fr] opacity-0'
                                : 'grid-rows-[1fr]',
                            sessions.length &&
                                kinds.map(
                                    (kind, k) =>
                                        !sessions.some(
                                            (session) => session.kind === kind,
                                        ) && show[k],
                                ),
                        )}
                    >
                        <div class="min-h-0 overflow-clip">
                            <p class="py-3 text-muted-foreground md:px-4">
                                {emptyLabel}
                            </p>
                        </div>
                    </li>
                </ul>
            </li>
        {/each}
    </ol>
</section>
