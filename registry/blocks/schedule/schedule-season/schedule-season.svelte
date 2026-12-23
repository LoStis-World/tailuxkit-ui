<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScheduleSeasonItem = {
        title: string;
        description?: string;
        from: number;
        to: number;
        href?: string;
    };

    export type ScheduleSeasonProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        months?: string[];
        items?: ScheduleSeasonItem[];
        nowLabel?: string;
        allYearLabel?: string;
    };
</script>

<script lang="ts">
    import { onMount } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Through the year',
        title = 'There is a good month for everything',
        description = 'Some things need dry rock, others need a roof. This is when each of them runs.',
        months = [
            'January',
            'February',
            'March',
            'April',
            'May',
            'June',
            'July',
            'August',
            'September',
            'October',
            'November',
            'December',
        ],
        items = [
            {
                title: 'Indoor wall',
                description: 'Ropes, boulders and the training room.',
                from: 1,
                to: 12,
            },
            {
                title: 'Outdoor tower',
                description: 'Eighteen metres of real weather.',
                from: 4,
                to: 10,
            },
            {
                title: 'Trips to the fjord',
                description: 'Two days on granite, gear included.',
                from: 5,
                to: 9,
            },
            {
                title: 'Holiday camp for kids',
                description: 'One week each, lunch at the wall.',
                from: 7,
                to: 8,
            },
            {
                title: 'Ice climbing',
                description: 'Only when the waterfall holds.',
                from: 12,
                to: 3,
            },
        ],
        nowLabel = 'Now',
        allYearLabel = 'All year',
        class: className,
        ...restProps
    }: ScheduleSeasonProps = $props();

    let current = $state(0);

    const month = (value: number) =>
        Math.min(12, Math.max(1, Math.round(value) || 1));

    function spans(from: number, to: number): [number, number][] {
        return from <= to
            ? [[from, to]]
            : [
                  [from, 12],
                  [1, to],
              ];
    }

    onMount(() => {
        current = new Date().getMonth() + 1;
    });
</script>

<section
    bind:this={ref}
    data-tlxk="schedule-season"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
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

    <div
        class="mt-12 grid md:grid-cols-[minmax(0,2fr)_minmax(0,5fr)] md:gap-x-10"
    >
        <ol
            aria-hidden="true"
            class="sticky top-0 z-2 grid grid-cols-12 border-b bg-background md:col-start-2"
        >
            {#each months as name, i (i)}
                <li
                    data-now={current === i + 1 ? '' : undefined}
                    class="relative py-3 text-center text-xs text-muted-foreground data-now:font-semibold data-now:text-foreground data-now:after:absolute data-now:after:inset-x-1 data-now:after:-bottom-px data-now:after:h-0.5 data-now:after:bg-foreground"
                >
                    <span class="sm:hidden">{name.slice(0, 1)}</span>
                    <span class="max-sm:hidden">{name.slice(0, 3)}</span>
                </li>
            {/each}
        </ol>
        <ul role="list" class="col-span-full grid md:grid-cols-subgrid">
            {#each items as item, i (i)}
                {const from = $derived(month(item.from))}
                {const to = $derived(month(item.to))}
                {const on = $derived(
                    spans(from, to).some(
                        ([start, end]) => current >= start && current <= end,
                    ),
                )}
                <li
                    data-tlxk="schedule-season-item"
                    data-on={on ? '' : undefined}
                    class={cn(
                        'group/season relative col-span-full grid gap-y-4 border-b py-6 md:grid-cols-subgrid md:items-center',
                        item.href &&
                            'has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50',
                    )}
                >
                    <div>
                        <Heading
                            as="h3"
                            class="mb-0 text-lg font-semibold text-pretty"
                        >
                            {#if item.href}
                                <a
                                    href={item.href}
                                    class="outline-none after:absolute after:inset-0 hover:underline hover:underline-offset-4"
                                >
                                    {item.title}
                                </a>
                            {:else}
                                {item.title}
                            {/if}
                        </Heading>
                        {#if item.description}
                            <p
                                class="mt-1 text-sm text-pretty text-muted-foreground"
                            >
                                {item.description}
                            </p>
                        {/if}
                    </div>
                    <div>
                        <div
                            aria-hidden="true"
                            class="grid h-9 grid-cols-12 rounded-[calc(var(--radius)*1.2)] bg-muted"
                        >
                            {#each spans(from, to) as [start, end] (start)}
                                <span
                                    style:grid-column="{start} / {end + 1}"
                                    class="row-start-1 rounded-[inherit] bg-foreground/25 group-data-on/season:bg-primary"
                                ></span>
                            {/each}
                        </div>
                        <p class="mt-2 text-sm">
                            {#if from === 1 && to === 12}
                                {allYearLabel}
                            {:else if from === to}
                                {months[from - 1]}
                            {:else}
                                {months[from - 1]} – {months[to - 1]}
                            {/if}
                            {#if on}
                                <span
                                    class="ms-2 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground"
                                >
                                    {nowLabel}
                                </span>
                            {/if}
                        </p>
                    </div>
                </li>
            {/each}
        </ul>
    </div>
</section>
