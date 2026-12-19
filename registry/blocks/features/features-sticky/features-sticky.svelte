<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FeaturesStickyItem = { title: string; description: string };

    export type FeaturesStickyProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        link?: { label: string; href: string } | null;
        items?: FeaturesStickyItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Everything included',
        title = 'All the small things a booking needs',
        description = 'No add-ons and no plugins. Every plan comes with all of this.',
        link = { label: 'Compare plans', href: '#' },
        items = [
            {
                title: 'Online booking page',
                description:
                    'Your services, prices and free times on one link you can share anywhere.',
            },
            {
                title: 'Reminders by text and email',
                description:
                    'Sent the day before, so fewer people forget to come.',
            },
            {
                title: 'Deposits',
                description:
                    'Ask for a part of the price when someone books, refunded if you cancel.',
            },
            {
                title: 'Buffer times',
                description:
                    'Add a few minutes between appointments to tidy up or travel.',
            },
            {
                title: 'Waiting list',
                description:
                    'When a slot frees up, the next person on the list gets a message.',
            },
            {
                title: 'Calendar sync',
                description:
                    'Two-way sync with the calendar you already use, so nothing is booked twice.',
            },
            {
                title: 'Team schedules',
                description:
                    'Each person sets their own hours; customers pick who they see.',
            },
        ],
        class: className,
        ...restProps
    }: FeaturesStickyProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="features-sticky"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-20',
        className,
    )}
>
    <div class="lg:sticky lg:top-24 lg:self-start">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <p
            aria-hidden="true"
            class="mt-10 font-heading text-8xl font-semibold tracking-tighter text-foreground/10 tabular-nums"
        >
            {String(items.length).padStart(2, '0')}
        </p>
        {#if link}
            <a
                href={link.href}
                class="mt-6 inline-flex rounded-full border px-5 py-2.5 text-sm font-semibold outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {link.label}
            </a>
        {/if}
    </div>
    <ul role="list" class="border-t">
        {#each items as item, i (item.title)}
            <li
                data-tlxk="features-sticky-item"
                class="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-4 border-b py-7"
            >
                <span
                    aria-hidden="true"
                    class="pt-1 text-sm text-muted-foreground tabular-nums"
                >
                    {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                    <Heading
                        as="h3"
                        class="mb-0 text-xl font-semibold tracking-tight"
                    >
                        {item.title}
                    </Heading>
                    <p class="mt-2 text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</section>
