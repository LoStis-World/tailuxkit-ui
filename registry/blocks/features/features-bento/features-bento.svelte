<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FeatureItem = {
        title: string;
        description: string;
        media?: Snippet;
    };

    export type FeaturesBentoProps = WithElementRef<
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
            title: 'Free slots at a glance',
            description:
                'Your week shows what is open before you say yes to anything.',
            media: weekVisual,
        },
        {
            title: 'One inbox for every booking',
            description:
                'Requests from your site, email and phone land in the same list, sorted by date.',
            media: inboxVisual,
        },
        {
            title: 'Deposits up front',
            description:
                'Ask for a share of the price when a client books. The rest is due on the day.',
            media: depositVisual,
        },
        {
            title: 'Reminders by text',
            description:
                'Clients get a message the day before. No-shows drop without you calling anyone.',
            media: reminderVisual,
        },
        {
            title: 'Works with your calendar',
            description:
                'Bookings sync both ways with Google, Outlook and Apple Calendar.',
            media: syncVisual,
        },
    ];

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const bookings = [
        { day: 1, start: 1, length: 2, label: 'Cut' },
        { day: 1, start: 5, length: 2, label: 'Color' },
        { day: 2, start: 2, length: 3, label: 'Color' },
        { day: 3, start: 1, length: 1, label: 'Trim' },
        { day: 3, start: 4, length: 2, label: 'New', fresh: true },
        { day: 4, start: 3, length: 3, label: 'Color' },
        { day: 5, start: 1, length: 2, label: 'Cut' },
        { day: 5, start: 5, length: 1, label: 'Trim' },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Why studios switch',
        title = 'Built around the way you already work',
        description = 'Keep your phone number and your calendar. We fill the gaps between them.',
        items = defaultItems,
        class: className,
        ...restProps
    }: FeaturesBentoProps = $props();
</script>

{#snippet weekVisual()}
    <div aria-hidden="true" class="flex flex-1 flex-col gap-3">
        <div class="grid grid-cols-5 gap-2 text-sm text-muted-foreground">
            {#each days as day (day)}
                <span>{day}</span>
            {/each}
        </div>
        <div
            class="grid min-h-72 flex-1 grid-cols-5 grid-rows-6 gap-x-2 gap-y-1.5 border-b bg-[linear-gradient(var(--border)_1px,transparent_1px)] bg-[size:100%_calc(100%/6)] py-0.75"
        >
            {#each bookings as booking, i (i)}
                <span
                    style:grid-column={booking.day}
                    style:grid-row="{booking.start} / span {booking.length}"
                    style:--view-from={0.12 + i * 0.022}
                    style:--view-to={0.26 + i * 0.022}
                    class={cn(
                        'overflow-clip rounded-[calc(var(--radius)*0.9)] p-2 text-xs font-medium view-steps [--scale-from:0.6] [--scale-to:1] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-steps:view-scale,view-fade] sm:p-3 sm:text-sm',
                        booking.fresh
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-secondary text-secondary-foreground',
                    )}
                >
                    {booking.label}
                </span>
            {/each}
        </div>
    </div>
{/snippet}

{#snippet inboxVisual()}
    <ul aria-hidden="true" class="flex flex-col divide-y border-y">
        {#each [['Website', 'Thu 10:00'], ['Email', 'Fri 14:30'], ['Phone', 'Sat 09:00'], ['Website', 'Mon 11:15']] as [source, time], i (i)}
            <li class="flex items-center gap-3 py-4">
                <span
                    class={cn(
                        'size-2 rounded-full',
                        i === 0 ? 'bg-primary' : 'bg-foreground/20',
                    )}
                ></span>
                <span class="font-medium">{source}</span>
                <span class="ms-auto text-muted-foreground tabular-nums">
                    {time}
                </span>
            </li>
        {/each}
    </ul>
{/snippet}

{#snippet depositVisual()}
    <div aria-hidden="true" class="flex flex-col gap-3">
        <div class="flex h-14 gap-1.5">
            <span class="w-[30%] rounded-[calc(var(--radius)*0.9)] bg-primary"
            ></span>
            <span class="flex-1 rounded-[calc(var(--radius)*0.9)] bg-secondary"
            ></span>
        </div>
        <div class="flex justify-between text-sm tabular-nums">
            <span class="font-medium">€24 now</span>
            <span class="text-muted-foreground">€56 on the day</span>
        </div>
    </div>
{/snippet}

{#snippet reminderVisual()}
    <div aria-hidden="true" class="flex flex-col gap-2 text-sm">
        <span
            class="self-start rounded-2xl rounded-es-sm bg-secondary px-4 py-2.5 text-secondary-foreground"
        >
            Tomorrow at 10:00, still good?
        </span>
        <span
            class="self-end rounded-2xl rounded-ee-sm bg-primary px-4 py-2.5 text-primary-foreground"
        >
            See you then
        </span>
    </div>
{/snippet}

{#snippet syncVisual()}
    <div aria-hidden="true" class="flex items-center text-sm font-medium">
        <span class="rounded-full border px-4 py-2.5">Google</span>
        <span class="h-px flex-1 bg-foreground/20"></span>
        <span class="size-4 rounded-full bg-primary"></span>
        <span class="h-px flex-1 bg-foreground/20"></span>
        <span class="rounded-full border px-4 py-2.5">Outlook</span>
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="features-bento"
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
        class="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-6"
    >
        {#each items as item (item.title)}
            <li
                data-tlxk="features-bento-item"
                class="view-track flex flex-col gap-10 rounded-[calc(var(--radius)*3)] border bg-card p-6 text-card-foreground sm:p-8 md:first:col-span-2 lg:col-span-2 lg:first:col-span-4"
            >
                {#if item.media}
                    <div class="flex min-h-0 flex-1 flex-col justify-center">
                        {@render item.media()}
                    </div>
                {/if}
                <div class="mt-auto">
                    <Heading as="h3" class="mb-0 text-xl/snug tracking-tight">
                        {item.title}
                    </Heading>
                    <p class="mt-2 max-w-md text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</section>
