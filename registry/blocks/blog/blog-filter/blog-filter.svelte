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
    import { Heading } from '@/components/heading';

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

    const uid = $props.id();

    const formatDate = new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
        timeZone: 'UTC',
    });

    const groups = $derived([
        { label: allLabel, posts },
        ...[...new Set(posts.map((post) => post.category))].map((category) => ({
            label: category,
            posts: posts.filter((post) => post.category === category),
        })),
    ]);
</script>

<section
    bind:this={ref}
    data-tlxk="blog-filter"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-8">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <fieldset class="flex flex-wrap gap-2">
        <legend class="sr-only">{legend}</legend>
        {#each groups as group, g (group.label)}
            <input
                type="radio"
                name="{uid}-topic"
                id="{uid}-{g}"
                checked={g === 0}
                class="sr-only"
            />
            <label
                for="{uid}-{g}"
                data-tlxk="blog-filter-tab"
                class="cursor-pointer rounded-full border px-4 py-1.5 text-sm font-medium transition-colors hover:border-foreground/40 [:checked+&]:border-foreground [:checked+&]:bg-foreground [:checked+&]:text-background [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                {group.label}
                <span class="ms-1 tabular-nums opacity-60">
                    {group.posts.length}
                </span>
            </label>
            <ul
                role="list"
                data-tlxk="blog-filter-panel"
                class="order-1 mt-8 hidden basis-full gap-4 sm:grid-cols-2 lg:grid-cols-3 [:checked+label+&]:grid"
            >
                {#each group.posts as post (post.href + post.title)}
                    <li
                        class="group relative flex flex-col rounded-[calc(var(--radius)*2)] border bg-card p-6 transition-colors hover:border-foreground/30 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
                    >
                        <p class="text-xs text-muted-foreground">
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
                            class="mt-3 mb-0 text-lg/snug font-semibold"
                        >
                            <a
                                href={post.href}
                                class="outline-none after:absolute after:inset-0"
                            >
                                {post.title}
                            </a>
                        </Heading>
                        <p
                            class="mt-2 text-sm text-pretty text-muted-foreground"
                        >
                            {post.excerpt}
                        </p>
                    </li>
                {/each}
            </ul>
        {/each}
    </fieldset>
</section>
