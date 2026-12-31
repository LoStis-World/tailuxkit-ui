<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FeatureItem = {
        title: string;
        description: string;
        icon?: Snippet;
    };

    export type FeaturesGridProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: FeatureItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    const defaultItems: FeatureItem[] = [
        {
            title: 'A booking page in a minute',
            description:
                'Pick the hours you work and share one link. Clients choose a free slot themselves.',
        },
        {
            title: 'Reminders that sound like you',
            description:
                'Write the message once. It goes out a day and an hour before each appointment.',
        },
        {
            title: 'Calendars stay in sync',
            description:
                'Connect your calendar and busy times block your booking page on their own.',
        },
        {
            title: 'Any time zone',
            description:
                'Clients see free slots in their time zone, you see bookings in yours.',
        },
        {
            title: 'Breaks between sessions',
            description:
                'Add ten minutes after each booking, so one session never runs into the next.',
        },
        {
            title: 'A weekly overview',
            description:
                'One email each Monday with every booking, cancellation and free gap.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Features',
        title = 'Fewer emails, more booked hours',
        description = 'Everything between a first message and a booked appointment, without the back and forth.',
        items = defaultItems,
        class: className,
        ...restProps
    }: FeaturesGridProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="features-grid"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-4xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul
        role="list"
        class="group/grid relative isolate mt-12 grid rounded-[calc(var(--radius)*3)] bg-foreground/5 p-2 [anchor-scope:--feature] before:absolute before:-z-1 before:hidden before:rounded-[calc(var(--radius)*3-0.5rem)] before:bg-card before:shadow-[0_1px_2px_oklch(0_0_0/0.06),0_16px_40px_-16px_oklch(0_0_0/0.18)] before:transition-[inset] before:duration-[calc(600ms*var(--motion-tempo,1))] before:ease-[cubic-bezier(0.22,1,0.36,1)] before:[inset:anchor(top)_anchor(right)_anchor(bottom)_anchor(left)] before:[position-anchor:--feature] motion-reduce:before:transition-none supports-[anchor-scope:--a]:before:block sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 dark:before:bg-foreground/10 dark:before:shadow-none"
    >
        {#each items as item (item.title)}
            <li
                data-tlxk="features-grid-item"
                class="relative flex min-h-44 flex-col gap-8 rounded-[calc(var(--radius)*3-0.5rem)] p-6 not-supports-[anchor-scope:--a]:hover:bg-card not-supports-[anchor-scope:--a]:first:bg-card first:[anchor-name:--feature] hover:[anchor-name:--feature] sm:min-h-72 sm:p-8"
            >
                <div class="flex items-start justify-between gap-6">
                    <Heading as="h3" class="mb-0 text-xl/snug tracking-tight">
                        {item.title}
                    </Heading>
                    <span
                        aria-hidden={item.icon ? undefined : 'true'}
                        class={cn(
                            'shrink-0 transition duration-[calc(600ms*var(--motion-tempo,1))] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                            item.icon
                                ? 'text-muted-foreground group-[:not(:has(li:hover))]/grid:in-[li:first-child]:text-primary in-[li:hover]:text-primary [&_svg]:size-6'
                                : 'mt-2 size-3 scale-50 rounded-full bg-foreground/30 group-[:not(:has(li:hover))]/grid:in-[li:first-child]:scale-100 group-[:not(:has(li:hover))]/grid:in-[li:first-child]:bg-primary in-[li:hover]:scale-100 in-[li:hover]:bg-primary',
                        )}
                    >
                        {@render item.icon?.()}
                    </span>
                </div>
                <p class="mt-auto max-w-xs text-pretty text-muted-foreground">
                    {item.description}
                </p>
            </li>
        {/each}
    </ul>
</section>
