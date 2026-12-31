<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AnnouncementFeedItem = {
        date: string;
        dateLabel: string;
        tag?: string;
        text: string;
        href: string;
    };

    export type AnnouncementFeedProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        items?: AnnouncementFeedItem[];
        link?: { label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Latest updates',
        items = [
            {
                date: '2027-02-18',
                dateLabel: 'Feb 18',
                tag: 'New',
                text: 'Shared albums keep working when you are offline.',
                href: '#',
            },
            {
                date: '2027-02-04',
                dateLabel: 'Feb 4',
                tag: 'Improved',
                text: 'Search finds photos by the text on signs and menus.',
                href: '#',
            },
            {
                date: '2027-01-21',
                dateLabel: 'Jan 21',
                text: 'Storage plans now start at 50 GB.',
                href: '#',
            },
        ],
        link = { label: 'View all updates', href: '#' },
        class: className,
        ...restProps
    }: AnnouncementFeedProps = $props();

    const uid = $props.id();
</script>

<aside
    bind:this={ref}
    data-tlxk="announcement-feed"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('mx-auto w-full max-w-3xl px-4 py-16 sm:px-6', className)}
>
    <div class="rounded-[calc(var(--radius)*2.5)] bg-muted p-2">
        <div
            class="flex items-center justify-between gap-4 px-4 pt-3 pb-4 sm:px-5"
        >
            <Heading
                as="h2"
                id="{uid}-title"
                class="mb-0 text-xl font-semibold"
            >
                {title}
            </Heading>
            {#if link}
                <a
                    href={link.href}
                    class="rounded-sm font-medium underline underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {link.label}
                </a>
            {/if}
        </div>
        <ul
            role="list"
            class="grid gap-1 overflow-clip rounded-[calc(var(--radius)*2.5-0.5rem)]"
        >
            {#each items as item (item.href + item.date)}
                <li
                    data-tlxk="announcement-feed-item"
                    class="relative flex flex-wrap items-baseline gap-x-4 gap-y-1 bg-background px-4 py-4 transition-colors duration-300 hover:bg-background/60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring"
                >
                    <time
                        datetime={item.date}
                        class="w-14 shrink-0 tabular-nums text-sm text-muted-foreground"
                    >
                        {item.dateLabel}
                    </time>
                    <p class="min-w-0 flex-1 text-pretty">
                        <a
                            href={item.href}
                            class="outline-none after:absolute after:inset-0"
                        >
                            {item.text}
                        </a>
                    </p>
                    {#if item.tag}
                        <span
                            class="rounded-full bg-primary/12 px-2.5 py-0.5 text-sm font-medium text-[var(--primary-text,var(--primary))]"
                        >
                            {item.tag}
                        </span>
                    {/if}
                </li>
            {/each}
        </ul>
    </div>
</aside>
