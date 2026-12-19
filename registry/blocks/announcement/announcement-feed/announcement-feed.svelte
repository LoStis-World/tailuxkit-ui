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
    class={cn('mx-auto w-full max-w-xl px-4 py-12 sm:px-6', className)}
>
    <div class="rounded-[calc(var(--radius)*2)] border bg-card">
        <div class="flex items-center justify-between gap-4 border-b px-5 py-3">
            <Heading
                as="h2"
                id="{uid}-title"
                class="mb-0 text-sm font-semibold"
            >
                {title}
            </Heading>
            {#if link}
                <a
                    href={link.href}
                    class="rounded-sm text-xs font-medium text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {link.label}
                </a>
            {/if}
        </div>
        <ul role="list" class="divide-y">
            {#each items as item (item.href + item.date)}
                <li
                    data-tlxk="announcement-feed-item"
                    class="relative flex gap-4 px-5 py-3.5 transition-colors hover:bg-muted/60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring"
                >
                    <time
                        datetime={item.date}
                        class="w-12 shrink-0 pt-0.5 tabular-nums text-xs text-muted-foreground"
                    >
                        {item.dateLabel}
                    </time>
                    <p class="min-w-0 flex-1 text-sm text-pretty">
                        {#if item.tag}
                            <span
                                class="me-1.5 rounded-full bg-primary/12 px-2 py-0.5 text-xs font-medium text-[var(--primary-text,var(--primary))]"
                            >
                                {item.tag}
                            </span>
                        {/if}
                        <a
                            href={item.href}
                            class="outline-none after:absolute after:inset-0"
                        >
                            {item.text}
                        </a>
                    </p>
                </li>
            {/each}
        </ul>
    </div>
</aside>
