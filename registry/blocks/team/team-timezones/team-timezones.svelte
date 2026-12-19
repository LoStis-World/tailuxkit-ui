<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamTimezonesPlace = {
        city: string;
        offset: number;
        people: { name: string; initials: string }[];
    };

    export type TeamTimezonesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        places?: TeamTimezonesPlace[];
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
                people: [{ name: 'Tomás Reyes', initials: 'TR' }],
            },
            {
                city: 'Lisbon',
                offset: 0,
                people: [
                    { name: 'Lena Fischer', initials: 'LF' },
                    { name: 'Sam Okafor', initials: 'SO' },
                ],
            },
            {
                city: 'Utrecht',
                offset: 1,
                people: [
                    { name: 'Mara Lindqvist', initials: 'ML' },
                    { name: 'Jonas Weber', initials: 'JW' },
                    { name: 'Kofi Mensah', initials: 'KM' },
                ],
            },
            {
                city: 'Bengaluru',
                offset: 5.5,
                people: [{ name: 'Priya Nair', initials: 'PN' }],
            },
            {
                city: 'Osaka',
                offset: 9,
                people: [{ name: 'Aiko Tanaka', initials: 'AT' }],
            },
        ],
        class: className,
        ...restProps
    }: TeamTimezonesProps = $props();

    const tints = [
        'bg-neutral-300',
        'bg-neutral-400',
        'bg-neutral-200',
        'bg-neutral-500',
    ];

    function utc(offset: number): string {
        const sign = offset < 0 ? '−' : '+';
        const hours = Math.floor(Math.abs(offset));
        const minutes = Math.round((Math.abs(offset) - hours) * 60);

        return `UTC${sign}${hours}${minutes ? `:${String(minutes).padStart(2, '0')}` : ''}`;
    }
</script>

<section
    bind:this={ref}
    data-tlxk="team-timezones"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-14 max-w-2xl">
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

    <ol
        class="relative grid gap-8 before:absolute before:inset-y-0 before:left-5 before:w-px before:bg-border md:grid-flow-col md:gap-4 md:before:inset-x-0 md:before:top-5 md:before:bottom-auto md:before:h-px md:before:w-auto"
    >
        {#each [...places].sort((a, b) => a.offset - b.offset) as place (place.city)}
            <li
                data-tlxk="team-timezones-place"
                class="relative flex gap-4 md:flex-col md:gap-3"
            >
                <span
                    aria-hidden="true"
                    class="relative z-1 grid size-10 shrink-0 place-items-center rounded-full border bg-background tabular-nums text-[0.625rem] text-muted-foreground"
                >
                    {place.offset >= 0 ? '+' : '−'}{Math.abs(place.offset)}
                </span>
                <div>
                    <Heading
                        as="h3"
                        class="mb-0 text-lg font-semibold tracking-tight"
                    >
                        {place.city}
                    </Heading>
                    <p class="tabular-nums text-xs text-muted-foreground">
                        {utc(place.offset)}
                    </p>
                    <ul role="list" class="mt-3 flex flex-wrap gap-1.5">
                        {#each place.people as person, i (person.name)}
                            <li
                                class="flex items-center gap-2 rounded-full border bg-card py-1 ps-1 pe-3 text-xs"
                            >
                                <span
                                    aria-hidden="true"
                                    class={cn(
                                        'grid size-6 place-items-center rounded-full text-[0.5625rem] leading-none font-semibold text-neutral-900',
                                        tints[i % tints.length],
                                    )}
                                >
                                    {person.initials}
                                </span>
                                {person.name}
                            </li>
                        {/each}
                    </ul>
                </div>
            </li>
        {/each}
    </ol>
</section>
