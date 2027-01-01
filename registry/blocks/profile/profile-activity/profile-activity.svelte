<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProfileActivityProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        start?: string;
        values?: number[];
        locale?: string;
        daysLabel?: string;
        streakLabel?: string;
        streakText?: (days: number) => string;
        hint?: string;
        readLabel?: string;
        describe?: (value: number) => string;
        lessLabel?: string;
        moreLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    function sampleYear() {
        return Array.from({ length: 364 }, (_, i) => {
            const season = 1.6 + Math.sin(((i - 80) / 364) * Math.PI * 2) * 1.2;
            const mood = ((i * 7919) % 97) / 97;
            const resting = Math.sin(i / 9) * 0.5 + mood < 0.35;

            return resting ? 0 : Math.ceil(mood * season * 2.4);
        });
    }

    let {
        ref = $bindable(null),
        title = 'A year outside',
        start = '2025-03-03',
        values = sampleYear(),
        locale = 'en-US',
        daysLabel = 'days on the coast',
        streakLabel = 'Longest run',
        streakText = (days) => `${days} days in a row`,
        hint = 'Days that follow each other grow together.',
        readLabel = 'Read a single day',
        describe = (value) =>
            value === 0
                ? 'at home'
                : value === 1
                  ? '1 hour outside'
                  : `${value} hours outside`,
        lessLabel = 'Less',
        moreLabel = 'More',
        class: className,
        ...restProps
    }: ProfileActivityProps = $props();

    const uid = $props.id();
    const DAY = 86_400_000;
    const levels = [
        'before:bg-primary/35',
        'before:bg-primary/55',
        'before:bg-primary/75',
        'before:bg-primary',
    ];

    let picked = $state<number | null>(null);

    const first = $derived(Date.parse(`${start}T00:00:00Z`) || 0);
    const offset = $derived((new Date(first).getUTCDay() + 6) % 7);
    const most = $derived(Math.max(1, ...values));
    const weeks = $derived(
        Array.from(
            { length: Math.ceil((offset + values.length) / 7) },
            (_, week) =>
                Array.from({ length: 7 }, (_, day) => week * 7 + day - offset),
        ),
    );
    const active = $derived(values.filter((value) => value > 0).length);
    const streak = $derived(
        values.reduce(
            ({ run, best }, value) => {
                const next = value > 0 ? run + 1 : 0;

                return { run: next, best: Math.max(best, next) };
            },
            { run: 0, best: 0 },
        ).best,
    );

    function dateOf(i: number, options: Intl.DateTimeFormatOptions) {
        return new Date(first + i * DAY).toLocaleDateString(locale, {
            ...options,
            timeZone: 'UTC',
        });
    }

    function monthOf(week: number[], w: number) {
        const begin = week.find(
            (i) => new Date(first + i * DAY).getUTCDate() === 1,
        );

        return begin !== undefined && w < weeks.length - 2
            ? dateOf(begin, { month: 'short' })
            : '';
    }

    function spoken(i: number) {
        return `${dateOf(i, { weekday: 'long', month: 'long', day: 'numeric' })}: ${describe(values[i] ?? 0)}`;
    }

    function read({ target }: PointerEvent) {
        const day = target instanceof HTMLElement ? target.dataset.day : '';

        picked = day ? Number(day) : null;
    }
</script>

<section
    bind:this={ref}
    data-tlxk="profile-activity"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn(
        '@container mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20',
        className,
    )}
>
    <header class="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
        <div>
            <Heading as="h2" id="{uid}-title" class="mb-0">{title}</Heading>
            {#if hint}
                <p class="mt-2 text-muted-foreground">{hint}</p>
            {/if}
        </div>
        <dl class="flex flex-wrap gap-x-10 gap-y-3">
            <div class="flex flex-col-reverse">
                <dt class="text-muted-foreground">{daysLabel}</dt>
                <dd
                    class="font-heading text-2xl font-semibold tracking-tight tabular-nums"
                >
                    {active}
                </dd>
            </div>
            <div class="flex flex-col-reverse">
                <dt class="text-muted-foreground">{streakLabel}</dt>
                <dd
                    class="font-heading text-2xl font-semibold tracking-tight tabular-nums"
                >
                    {streakText(streak)}
                </dd>
            </div>
        </dl>
    </header>

    <div
        data-tlxk="profile-activity-calendar"
        class="relative mt-8 rounded-lg has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 has-focus-visible:ring-offset-8 has-focus-visible:ring-offset-background"
    >
        <input
            type="range"
            min="0"
            max={Math.max(values.length - 1, 0)}
            step="1"
            aria-label={readLabel}
            aria-valuetext={spoken(picked ?? values.length - 1)}
            bind:value={
                () => picked ?? values.length - 1, (next) => (picked = next)
            }
            onfocus={() => (picked ??= values.length - 1)}
            onblur={() => (picked = null)}
            class="sr-only"
        />
        <div
            aria-hidden="true"
            onpointermove={read}
            onpointerleave={() => (picked = null)}
            class="grid auto-cols-fr grid-flow-col"
        >
            {#each weeks as week, w (w)}
                <div
                    class="grid min-w-0 grid-rows-[1.5rem_repeat(7,auto)] @max-2xl:nth-last-[n+21]:hidden"
                >
                    <span
                        class="w-0 overflow-visible text-xs whitespace-nowrap text-muted-foreground"
                    >
                        {monthOf(week, w)}
                    </span>
                    {#each week as i (i)}
                        {const value = $derived(values[i])}
                        <span
                            data-day={value === undefined ? undefined : i}
                            data-picked={picked === i ? '' : undefined}
                            class={cn(
                                'relative aspect-square before:absolute before:inset-x-[12%] before:transition-colors data-picked:before:bg-foreground',
                                value === undefined && 'before:hidden',
                                value === 0 &&
                                    'before:inset-[38%] before:rounded-full before:bg-foreground/20',
                                value > 0 && [
                                    levels[Math.ceil((value / most) * 4) - 1],
                                    week.includes(i - 1) && values[i - 1] > 0
                                        ? 'before:top-0'
                                        : 'before:top-[12%] before:rounded-t-full',
                                    week.includes(i + 1) && values[i + 1] > 0
                                        ? 'before:bottom-0'
                                        : 'before:bottom-[12%] before:rounded-b-full',
                                ],
                            )}
                        ></span>
                    {/each}
                </div>
            {/each}
        </div>
    </div>

    <footer
        aria-hidden="true"
        class="mt-5 flex flex-wrap justify-between gap-x-8 gap-y-2 text-sm text-muted-foreground"
    >
        <p class="min-h-5 tabular-nums">
            {picked === null ? '' : spoken(picked)}
        </p>
        <p class="flex items-center gap-2">
            {lessLabel}
            <span class="flex">
                {#each levels as level, l (l)}
                    <span
                        class={cn(
                            'relative h-3 w-4 before:absolute before:inset-0 first:before:rounded-s-full last:before:rounded-e-full',
                            level,
                        )}
                    ></span>
                {/each}
            </span>
            {moreLabel}
        </p>
    </footer>
</section>
