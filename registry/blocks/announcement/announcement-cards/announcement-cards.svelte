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
                dateLabel: 'Dec 2',
                title: 'Albums you can share with 50 people',
                description:
                    'Everyone adds their own photos, you keep the originals.',
                href: '#',
            },
            {
                kind: 'Event',
                date: '2026-12-14',
                dateLabel: 'Dec 14',
                title: 'Live: sorting 10,000 photos in an evening',
                description: 'A free one-hour session with our support team.',
                href: '#',
            },
            {
                kind: 'Company',
                date: '2026-11-20',
                dateLabel: 'Nov 20',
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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10 flex items-baseline justify-between gap-6">
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if all}
            <a
                href={all.href}
                class="shrink-0 rounded-sm font-medium underline underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {all.label}
            </a>
        {/if}
    </div>
    <ul
        role="list"
        class="grid gap-1 overflow-clip rounded-[calc(var(--radius)*2.5)] md:grid-cols-[3fr_2fr]"
    >
        {#each items as item (item.title)}
            <li
                data-tlxk="announcement-cards-item"
                class="group/card relative flex flex-col bg-muted p-6 transition-colors duration-500 first:row-span-2 first:min-h-80 first:bg-primary first:text-primary-foreground hover:bg-foreground/10 first:hover:bg-primary has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-current motion-reduce:transition-none sm:p-8"
            >
                <p
                    class="flex items-center justify-between gap-3 text-sm text-muted-foreground group-first/card:text-primary-foreground"
                >
                    {item.kind}
                    <time datetime={item.date}>{item.dateLabel}</time>
                </p>
                <Heading
                    as="h3"
                    class="mt-auto mb-0 pt-10 text-lg font-semibold text-balance group-first/card:text-3xl group-first/card:text-inherit sm:group-first/card:text-4xl"
                >
                    <a
                        href={item.href}
                        class="outline-none after:absolute after:inset-0"
                    >
                        {item.title}
                    </a>
                </Heading>
                <p
                    class="mt-2 max-w-md pe-10 text-pretty text-muted-foreground group-first/card:mt-4 group-first/card:text-primary-foreground"
                >
                    {item.description}
                </p>
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="absolute right-6 bottom-6 size-5 transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover/card:translate-x-1 group-hover/card:-translate-y-1 sm:right-8 sm:bottom-8"
                >
                    <path d="M7 17 17 7M8 7h9v9" />
                </svg>
            </li>
        {/each}
    </ul>
</section>
