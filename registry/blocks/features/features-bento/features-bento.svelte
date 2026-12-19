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
    import * as BentoGrid from '@/components/bento-grid';

    const defaultItems: FeatureItem[] = [
        {
            title: 'One inbox for every booking',
            description:
                'Requests from your site, email and phone land in the same list, sorted by date.',
            media: inboxVisual,
        },
        {
            title: 'Free slots at a glance',
            description:
                'Your week shows what is open before you say yes to anything.',
            media: weekVisual,
        },
        {
            title: 'Deposits up front',
            description:
                'Ask for a share of the price when a client books. The rest is due on the day.',
        },
        {
            title: 'Reminders by text',
            description:
                'Clients get a message the day before. No-shows drop without you calling anyone.',
        },
        {
            title: 'Works with your calendar',
            description:
                'Bookings sync both ways with Google, Outlook and Apple Calendar, so nothing gets booked twice.',
            media: syncVisual,
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Why studios switch',
        title = 'Built around the way you already work',
        description = 'Keep your phone number and your calendar. YourProject fills the gaps between them.',
        items = defaultItems,
        class: className,
        ...restProps
    }: FeaturesBentoProps = $props();
</script>

{#snippet inboxVisual()}
    <ul aria-hidden="true" class="flex flex-col gap-2">
        {#each [['Website', 'Thu 10:00'], ['Email', 'Fri 14:30'], ['Phone', 'Sat 09:00']] as [source, time] (source)}
            <li
                class="flex items-center justify-between gap-3 rounded-lg border bg-foreground/[0.03] px-3 py-2 text-xs"
            >
                <span
                    class="rounded-full bg-primary/10 px-2 py-0.5 font-medium text-primary"
                >
                    {source}
                </span>
                <span class="tabular-nums text-muted-foreground">{time}</span>
            </li>
        {/each}
    </ul>
{/snippet}

{#snippet weekVisual()}
    <div aria-hidden="true" class="grid grid-cols-7 gap-1.5">
        {#each ['M', 'T', 'W', 'T', 'F', 'S', 'S'] as day, d (d)}
            <div class="flex flex-col gap-1.5">
                <span
                    class="text-center tabular-nums text-[0.625rem] text-muted-foreground"
                >
                    {day}
                </span>
                {#each { length: 4 }, slot (slot)}
                    <span
                        class={cn(
                            'h-5 rounded-md border',
                            (d * 3 + slot) % 5 === 1
                                ? 'border-primary/40 bg-primary/15'
                                : 'bg-foreground/[0.06]',
                        )}
                    ></span>
                {/each}
            </div>
        {/each}
    </div>
{/snippet}

{#snippet syncVisual()}
    <div
        aria-hidden="true"
        class="flex items-center justify-center gap-2 text-xs"
    >
        {#each ['Google', 'YourProject', 'Outlook'] as name, n (name)}
            {#if n > 0}
                <span class="h-px w-6 bg-border sm:w-10"></span>
            {/if}
            <span
                class={cn(
                    'rounded-lg border px-3 py-2 font-medium',
                    name === 'YourProject'
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'bg-foreground/[0.03]',
                )}
            >
                {name}
            </span>
        {/each}
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="features-bento"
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

    <BentoGrid.Root layout="features" class="mt-14">
        {#each items as item (item.title)}
            <BentoGrid.Item>
                {#if item.media}
                    <div
                        class="mb-6 flex min-h-0 flex-1 flex-col justify-center"
                    >
                        {@render item.media()}
                    </div>
                {/if}
                <div class="mt-auto">
                    <Heading as="h3" class="mb-0 text-lg/snug">
                        {item.title}
                    </Heading>
                    <p class="mt-2 text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                </div>
            </BentoGrid.Item>
        {/each}
    </BentoGrid.Root>
</section>
