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
                'Write the message once. YourProject sends it a day and an hour before each appointment.',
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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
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

    <ul class="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {#each items as item, i (item.title)}
            <li class="border-t pt-6">
                {#if item.icon}
                    <div class="text-primary [&_svg]:size-6">
                        {@render item.icon()}
                    </div>
                {:else}
                    <p
                        aria-hidden="true"
                        class="tabular-nums text-xs text-muted-foreground"
                    >
                        {String(i + 1).padStart(2, '0')}
                    </p>
                {/if}
                <Heading as="h3" class="mt-4 mb-0 text-lg/snug">
                    {item.title}
                </Heading>
                <p class="mt-2 text-pretty text-muted-foreground">
                    {item.description}
                </p>
            </li>
        {/each}
    </ul>
</section>
