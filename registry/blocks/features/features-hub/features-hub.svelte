<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FeaturesHubItem = {
        title: string;
        description: string;
    };

    export type FeaturesHubProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        hub?: string;
        hubNote?: string;
        items?: FeaturesHubItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'One place for every booking',
        title = 'Everything runs through your calendar',
        description = 'Bookings, payments and messages all start from the same schedule, so nothing has to be copied by hand.',
        hub = 'Your calendar',
        hubNote = 'One schedule',
        items = [
            {
                title: 'Booking page',
                description: 'Clients pick a free time from one link.',
            },
            {
                title: 'Reminders',
                description: 'A text the day before cuts no-shows.',
            },
            {
                title: 'Deposits',
                description: 'Take a part up front when they book.',
            },
            {
                title: 'Calendar sync',
                description: 'Google, Outlook and Apple stay in step.',
            },
            {
                title: 'Waitlist',
                description: 'Freed slots go to the next in line.',
            },
            {
                title: 'Reports',
                description: 'See busy days and quiet hours at a glance.',
            },
        ],
        class: className,
        ...restProps
    }: FeaturesHubProps = $props();

    const half = $derived(Math.ceil(items.length / 2));
    const sides = $derived([items.slice(0, half), items.slice(half)]);
</script>

{#snippet side(list: FeaturesHubItem[], index: number)}
    <ul
        role="list"
        data-tlxk="features-hub-side"
        data-side={index === 0 ? 'start' : 'end'}
        style="--rows: {list.length}"
        class="group/side relative grid auto-rows-fr gap-4 lg:before:absolute lg:before:top-[calc((100%-(var(--rows)-1)*1rem)/(2*var(--rows)))] lg:before:bottom-[calc((100%-(var(--rows)-1)*1rem)/(2*var(--rows)))] lg:before:w-px lg:before:bg-border lg:data-[side=end]:before:-left-6 lg:data-[side=start]:before:-right-6"
    >
        {#each list as item (item.title)}
            <li
                data-tlxk="features-hub-item"
                class="group/item relative flex flex-col justify-center rounded-[calc(var(--radius)*2.5)] border bg-card p-6 text-card-foreground transition-colors duration-300 hover:border-primary lg:after:absolute lg:after:top-1/2 lg:after:h-px lg:after:w-6 lg:after:bg-border lg:after:transition-colors lg:after:duration-300 lg:group-data-[side=end]/side:after:right-full lg:group-data-[side=start]/side:after:left-full lg:hover:after:bg-primary motion-reduce:transition-none"
            >
                <Heading as="h3" class="mb-0 text-lg tracking-tight">
                    {item.title}
                </Heading>
                <p class="mt-1 text-pretty text-muted-foreground">
                    {item.description}
                </p>
            </li>
        {/each}
    </ul>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="features-hub"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-14 max-w-4xl text-center sm:mb-20">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mx-auto mt-6 max-w-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div
        class="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-12"
    >
        {@render side(sides[0], 0)}
        <div
            data-tlxk="features-hub-center"
            class="relative order-first grid aspect-square w-full max-w-56 place-items-center justify-self-center rounded-[calc(var(--radius)*3)] bg-primary p-6 text-center text-primary-foreground shadow-[0_0_0_10px_color-mix(in_oklab,var(--primary)_12%,transparent)] sm:col-span-2 lg:order-none lg:col-span-1 lg:w-56 lg:before:absolute lg:before:top-1/2 lg:before:right-full lg:before:h-px lg:before:w-6 lg:before:bg-border lg:after:absolute lg:after:top-1/2 lg:after:left-full lg:after:h-px lg:after:w-6 lg:after:bg-border"
        >
            <div>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="mx-auto mb-3 size-10"
                >
                    <rect x="3" y="5" width="18" height="16" rx="3" />
                    <path d="M3 10h18M8 3v4M16 3v4" />
                    <path d="m9 15 2 2 4-4" />
                </svg>
                <p class="text-xl font-semibold tracking-tight">{hub}</p>
                {#if hubNote}
                    <p class="mt-0.5 opacity-80">{hubNote}</p>
                {/if}
            </div>
        </div>
        {@render side(sides[1], 1)}
    </div>
</section>
