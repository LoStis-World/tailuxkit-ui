<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AnnouncementCardsItem = {
        kind: string;
        date: string;
        dateLabel: string;
        title: string;
        description: string;
        href: string;
    };

    export type AnnouncementCardsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        items?: AnnouncementCardsItem[];
        all?: { label: string; href: string };
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'What is new',
        items = [
            {
                kind: 'Product',
                date: '2026-12-02',
                dateLabel: '2 Dec',
                title: 'Albums you can share with 50 people',
                description:
                    'Everyone adds their own photos, you keep the originals.',
                href: '#',
            },
            {
                kind: 'Event',
                date: '2026-12-14',
                dateLabel: '14 Dec',
                title: 'Live: sorting 10,000 photos in an evening',
                description: 'A free one-hour session with our support team.',
                href: '#',
            },
            {
                kind: 'Company',
                date: '2026-11-20',
                dateLabel: '20 Nov',
                title: 'Your photos now stay in Europe',
                description: 'Every file is stored in Frankfurt and Oslo.',
                href: '#',
            },
        ],
        all = { label: 'All news', href: '#' },
        class: className,
        ...restProps
    }: AnnouncementCardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="announcement-cards"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16', className)}
>
    <div class="mb-6 flex items-baseline justify-between gap-4">
        <Heading as="h2" class="mb-0 text-xl font-semibold">{title}</Heading>
        {#if all}
            <a
                href={all.href}
                class="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
                {all.label}
            </a>
        {/if}
    </div>
    <ul role="list" class="grid gap-4 md:grid-cols-3">
        {#each items as item (item.title)}
            <li
                data-tlxk="announcement-cards-item"
                class="group/card relative flex flex-col rounded-[calc(var(--radius)*2)] border bg-card p-5 text-card-foreground transition-colors has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 hover:border-primary/50"
            >
                <p class="flex items-center justify-between gap-3 text-xs">
                    <span
                        class="rounded-full bg-muted px-2 py-0.5 font-medium text-muted-foreground"
                    >
                        {item.kind}
                    </span>
                    <time datetime={item.date} class="text-muted-foreground">
                        {item.dateLabel}
                    </time>
                </p>
                <Heading
                    as="h3"
                    class="mt-4 mb-0 text-base font-semibold text-pretty"
                >
                    <a
                        href={item.href}
                        class="outline-none after:absolute after:inset-0"
                    >
                        {item.title}
                    </a>
                </Heading>
                <p class="mt-1.5 text-sm text-pretty text-muted-foreground">
                    {item.description}
                </p>
            </li>
        {/each}
    </ul>
</section>
