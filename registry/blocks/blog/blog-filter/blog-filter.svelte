<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogFilterPost = {
        title: string;
        excerpt: string;
        href: string;
        date: string;
        category: string;
    };

    export type BlogFilterProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        legend?: string;
        allLabel?: string;
        posts?: BlogFilterPost[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { filterTransition } from '@/lib/filter-transition.js';
    import { Heading } from '@/components/heading';
    import { SegmentedControl } from '@/components/segmented-control';

    let {
        ref = $bindable(null),
        eyebrow = 'Journal',
        title = 'Read by topic',
        legend = 'Show articles about',
        allLabel = 'All',
        posts = [
            {
                title: 'Why your easy runs should feel almost too easy',
                excerpt:
                    'Slow miles build the engine. Here is how slow is slow enough.',
                href: '#',
                date: '2026-11-24',
                category: 'Training',
            },
            {
                title: 'The two-week taper, explained with real race data',
                excerpt:
                    'We compared 4,000 marathon builds to see what the last fortnight changes.',
                href: '#',
                date: '2026-11-17',
                category: 'Research',
            },
            {
                title: 'Running in the dark: lights, routes and a little nerve',
                excerpt: 'Winter does not have to mean the treadmill.',
                href: '#',
                date: '2026-11-09',
                category: 'Guides',
            },
            {
                title: 'Route planning now follows street lights',
                excerpt:
                    'Turn on lit routes and the planner prefers well-lit streets after sunset.',
                href: '#',
                date: '2026-11-04',
                category: 'Product',
            },
            {
                title: 'Shoes do not need a rest day. Your calves do.',
                excerpt:
                    'What actually recovers between runs, and what does not.',
                href: '#',
                date: '2026-11-02',
                category: 'Training',
            },
            {
                title: 'Packing for your first trail race',
                excerpt:
                    'A short list that fits in a vest, tested on three mountains.',
                href: '#',
                date: '2026-10-26',
                category: 'Guides',
            },
        ],
        class: className,
        ...restProps
    }: BlogFilterProps = $props();

    let list: HTMLUListElement;

    const formatDate = new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
        timeZone: 'UTC',
    });

    const hide = [
        'group-has-[label:nth-of-type(2)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(3)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(4)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(5)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(6)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(7)>input:checked]/filter:hidden',
        'group-has-[label:nth-of-type(8)>input:checked]/filter:hidden',
    ];

    const topics = $derived(
        [...new Set(posts.map((post) => post.category))].slice(0, hide.length),
    );
</script>

<section
    bind:this={ref}
    {@attach (node) => filterTransition(node, list)}
    data-tlxk="blog-filter"
    {...restProps}
    class={cn(
        'group/filter mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="mb-10">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <div
        class="-mx-4 -my-1 no-scrollbar max-w-[calc(100%+2rem)] overflow-x-auto px-4 py-1 sm:-mx-6 sm:max-w-[calc(100%+3rem)] sm:px-6 md:-mx-1 md:max-w-[calc(100%+0.5rem)] md:px-1"
    >
        <SegmentedControl
            class="min-w-max"
            options={[
                { value: '', label: allLabel },
                ...topics.map((topic) => ({ value: topic, label: topic })),
            ]}
            label={legend}
            value=""
        />
    </div>
    <ul
        bind:this={list}
        role="list"
        aria-live="polite"
        class="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
    >
        {#each posts as post (post.href + post.title)}
            <li
                class={cn(
                    'group relative flex min-h-64 flex-col rounded-[calc(var(--radius)*2)] bg-muted p-6 transition-colors duration-500 hover:bg-foreground/10 has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-ring sm:p-8',
                    topics.map((topic, k) =>
                        topic === post.category ? '' : hide[k],
                    ),
                )}
            >
                <p class="text-sm text-muted-foreground">
                    <span
                        class="font-medium text-[var(--primary-text,var(--primary))]"
                    >
                        {post.category}
                    </span>
                    <span aria-hidden="true" class="mx-1">·</span>
                    <time datetime={post.date}>
                        {formatDate.format(new Date(post.date))}
                    </time>
                </p>
                <Heading
                    as="h3"
                    class="mt-auto mb-0 pt-10 text-xl/snug font-semibold text-balance"
                >
                    <a
                        href={post.href}
                        class="outline-none after:absolute after:inset-0"
                    >
                        {post.title}
                    </a>
                </Heading>
                <p class="mt-2 text-pretty text-muted-foreground">
                    {post.excerpt}
                </p>
            </li>
        {/each}
    </ul>
</section>
