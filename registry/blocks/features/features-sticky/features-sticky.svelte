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
    import { Button } from '@/components/ui/button';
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
        'view-track mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-20',
        className,
    )}
>
    <div class="lg:sticky lg:top-24 lg:self-start">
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
        <div aria-hidden="true" class="mt-12 hidden h-24 gap-1.5 lg:flex">
            {#each items as item, i (item.title)}
                <span
                    style:--view-from={i / items.length}
                    style:--view-to={(i + 1) / items.length}
                    class="relative flex-1 overflow-clip rounded-[calc(var(--radius)*0.6)] bg-foreground/8 before:absolute before:inset-0 before:origin-bottom before:bg-primary before:view-steps before:[--scale-from:1_0] before:[--scale-to:1] before:[--view-steps:view-scale]"
                ></span>
            {/each}
        </div>
        {#if link}
            <Button
                size="lg"
                href={link.href}
                class="mt-10 border-foreground/20 bg-transparent text-foreground hover:border-foreground hover:bg-foreground hover:text-background"
            >
                {link.label}
            </Button>
        {/if}
    </div>
    <ul role="list" class="border-b border-foreground/20">
        {#each items as item, i (item.title)}
            <li
                data-tlxk="features-sticky-item"
                style:--view-from={i / items.length}
                style:--view-to={(i + 1) / items.length}
                class="relative border-t border-foreground/20 py-8 pe-10 before:absolute before:top-10 before:right-0 before:size-3 before:rounded-full before:bg-foreground/15 after:absolute after:top-10 after:right-0 after:size-3 after:rounded-full after:bg-primary after:view-steps after:[--scale-from:0] after:[--scale-to:1] after:[--view-steps:view-scale] lg:py-12 lg:before:top-14 lg:after:top-14"
            >
                <Heading as="h3" class="mb-0 text-2xl tracking-tight">
                    {item.title}
                </Heading>
                <p class="mt-2 max-w-md text-pretty text-muted-foreground">
                    {item.description}
                </p>
            </li>
        {/each}
    </ul>
</section>
