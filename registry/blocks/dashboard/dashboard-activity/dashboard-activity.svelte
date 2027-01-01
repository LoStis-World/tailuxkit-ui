<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { PictureSource } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DashboardActivityEvent = {
        who: string;
        picture?: PictureSource;
        action: string;
        target?: string;
        href?: string;
        time: string;
        unseen?: boolean;
        more?: string[];
    };

    export type DashboardActivityDay = {
        day: string;
        events: DashboardActivityEvent[];
    };

    export type DashboardActivityProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        days?: DashboardActivityDay[];
        seenLabel?: string;
        moreLabel?: (count: number) => string;
        link?: { label: string; href: string } | null;
        avatar?: Snippet<[DashboardActivityEvent]>;
    };
</script>

<script lang="ts">
    import { getInitials } from '@/lib/get-initials.js';
    import { cn } from '@/lib/utils.js';
    import * as Avatar from '@/components/ui/avatar';
    import { Button } from '@/components/ui/button';
    import * as Card from '@/components/ui/card';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'What happened',
        days = [
            {
                day: 'Today',
                events: [
                    {
                        who: 'Hanna Kivi',
                        action: 'reserved',
                        target: 'The Quiet Engine',
                        href: '#',
                        time: '11:42',
                        unseen: true,
                    },
                    {
                        who: 'Omar Said',
                        action: 'returned',
                        target: 'Bread for Beginners',
                        href: '#',
                        time: '10:15',
                        unseen: true,
                        more: [
                            'A Short History of Fog',
                            'Maps of Places That Moved',
                            'Night Trains of the North',
                        ],
                    },
                    {
                        who: 'Lea Winter',
                        action: 'opened the reading room for',
                        target: 'Poetry breakfast',
                        href: '#',
                        time: '08:55',
                    },
                ],
            },
            {
                day: 'Yesterday',
                events: [
                    {
                        who: 'Priya Raman',
                        action: 'joined as a reader',
                        time: '17:20',
                    },
                    {
                        who: 'Lea Winter',
                        action: 'added to the catalog',
                        target: 'Nine Ways to Cross a River',
                        href: '#',
                        time: '14:08',
                        more: [
                            'The Salt Path Home',
                            'Beekeeping in Small Gardens',
                        ],
                    },
                ],
            },
        ],
        seenLabel = 'You have seen everything below',
        moreLabel = (count) => `and ${count} more`,
        link = { label: 'All activity', href: '#' },
        avatar,
        class: className,
        ...restProps
    }: DashboardActivityProps = $props();

    const uid = $props.id();

    const lastUnseen = $derived(
        days.flatMap(({ events }) => events).findLast(({ unseen }) => unseen),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="dashboard-activity"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-4xl p-4 sm:p-6', className)}
>
    <Card.Root class="gap-0 text-base @2xl:[--card-spacing:--spacing(7)]">
        <Card.Header class="items-center">
            <Heading as="h2" id="{uid}-title" class="mb-0 text-xl">
                {title}
            </Heading>
            {#if link}<Card.Action class="row-span-1 self-center">
                    <Button href={link.href} variant="ghost" size="sm">
                        {link.label}
                    </Button>
                </Card.Action>{/if}
        </Card.Header><Card.Content>
            {#each days as { day, events }, d (d)}
                <section
                    aria-labelledby="{uid}-day-{d}"
                    class="mt-6 grid gap-x-6 gap-y-3 @2xl:grid-cols-[6rem_minmax(0,1fr)]"
                >
                    <Heading
                        as="h3"
                        id="{uid}-day-{d}"
                        class="mb-0 font-sans text-sm font-medium tracking-normal text-muted-foreground @2xl:pt-2"
                    >
                        {day}
                    </Heading>
                    <ol role="list">
                        {#each events as event, e (e)}
                            <li
                                data-tlxk="dashboard-activity-event"
                                class="relative grid grid-cols-[2.25rem_minmax(0,1fr)_auto] gap-x-3 pb-5 not-last:before:absolute not-last:before:top-11 not-last:before:bottom-1.5 not-last:before:left-[1.0625rem] not-last:before:w-px not-last:before:bg-border last:pb-1"
                            >
                                <Avatar.Root
                                    aria-hidden="true"
                                    class="size-9 overflow-clip [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                                >
                                    {#if avatar}
                                        {@render avatar(event)}
                                    {:else if event.picture}
                                        <Picture
                                            src={event.picture}
                                            alt=""
                                            sizes="36px"
                                            loading="lazy"
                                        />
                                    {:else}
                                        <Avatar.Fallback
                                            class="text-xs font-medium"
                                        >
                                            {getInitials(event.who)}
                                        </Avatar.Fallback>{/if}
                                </Avatar.Root>
                                <div class="min-w-0 pt-1.5">
                                    <p
                                        class="text-pretty text-muted-foreground"
                                    >
                                        <span
                                            class="font-medium text-foreground"
                                        >
                                            {event.who}
                                        </span>
                                        {event.action}
                                        {#if event.target && event.href}
                                            <a
                                                href={event.href}
                                                class="rounded-sm text-foreground underline decoration-foreground/25 underline-offset-4 outline-none hover:decoration-current focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                            >
                                                {event.target}
                                            </a>
                                        {:else if event.target}
                                            <span class="text-foreground">
                                                {event.target}
                                            </span>
                                        {/if}
                                    </p>
                                    {#if event.more?.length}
                                        <details
                                            class="group/more mt-1 text-muted-foreground [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip open:details-content:h-auto motion-safe:details-content:transition-[height,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:details-content:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                                        >
                                            <summary
                                                class="inline-flex cursor-pointer items-center gap-1 rounded-sm outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                                            >
                                                {moreLabel(event.more.length)}
                                                <svg
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    stroke-width="2"
                                                    stroke-linecap="round"
                                                    stroke-linejoin="round"
                                                    aria-hidden="true"
                                                    class="size-4 transition-[rotate] duration-200 group-open/more:rotate-180"
                                                >
                                                    <path d="m6 9 6 6 6-6" />
                                                </svg>
                                            </summary>
                                            <ul role="list" class="pt-1">
                                                {#each event.more as item, i (i)}
                                                    <li class="py-0.5">
                                                        {item}
                                                    </li>
                                                {/each}
                                            </ul>
                                        </details>
                                    {/if}
                                </div>
                                <p
                                    class="flex h-fit items-center gap-2 pt-1.5 text-sm text-muted-foreground tabular-nums"
                                >
                                    {#if event.unseen}
                                        <span
                                            class="size-2 rounded-full bg-primary"
                                        >
                                            <span class="sr-only">New</span>
                                        </span>
                                    {/if}
                                    {event.time}
                                </p>
                            </li>
                            {#if event === lastUnseen && seenLabel}
                                <li
                                    data-tlxk="dashboard-activity-seen"
                                    class="mb-5 flex items-center gap-3 text-sm text-[var(--primary-text,var(--primary))] after:h-px after:flex-1 after:bg-current after:opacity-40"
                                >
                                    {seenLabel}
                                </li>
                            {/if}
                        {/each}
                    </ol>
                </section>
            {/each}
        </Card.Content>
    </Card.Root>
</section>
