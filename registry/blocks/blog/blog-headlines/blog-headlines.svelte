<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogHeadlinesPost = {
        title: string;
        href: string;
        date: string;
        category?: string;
        readTime?: string;
    };

    export type BlogHeadlinesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        link?: { label: string; href: string } | null;
        posts?: BlogHeadlinesPost[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Most read this month',
        link = { label: 'All articles', href: '#' },
        posts = [
            {
                title: 'Why your easy runs should feel almost too easy',
                href: '#',
                date: '2026-11-24',
                category: 'Training',
                readTime: '6 min',
            },
            {
                title: 'The two-week taper, explained with real race data',
                href: '#',
                date: '2026-11-17',
                category: 'Research',
                readTime: '9 min',
            },
            {
                title: 'Running in the dark: lights, routes and a little nerve',
                href: '#',
                date: '2026-11-09',
                category: 'Guides',
                readTime: '5 min',
            },
            {
                title: 'Shoes do not need a rest day. Your calves do.',
                href: '#',
                date: '2026-11-02',
                category: 'Training',
                readTime: '4 min',
            },
        ],
        class: className,
        ...restProps
    }: BlogHeadlinesProps = $props();

    const formatDate = new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
        timeZone: 'UTC',
    });
</script>

<section
    bind:this={ref}
    data-tlxk="blog-headlines"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <Heading
            as="h2"
            class="mb-0 text-base font-medium text-muted-foreground"
        >
            {title}
        </Heading>
        {#if link}
            <a
                href={link.href}
                class="rounded-sm text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {link.label}
            </a>
        {/if}
    </div>
    <ol class="border-t">
        {#each posts as post, i (post.href + post.title)}
            <li
                data-tlxk="blog-headlines-item"
                class="group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b py-6 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring sm:grid-cols-[4rem_minmax(0,1fr)_auto] sm:items-center sm:py-8"
            >
                <span
                    aria-hidden="true"
                    class="text-sm text-muted-foreground tabular-nums sm:text-base"
                >
                    {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                    <Heading
                        as="h3"
                        class="mb-0 text-2xl font-semibold tracking-tight text-balance sm:text-4xl"
                    >
                        <a
                            href={post.href}
                            class="outline-none after:absolute after:inset-0 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-6"
                        >
                            {post.title}
                        </a>
                    </Heading>
                    <p
                        class="mt-3 flex flex-wrap gap-x-2 text-sm text-muted-foreground"
                    >
                        {#if post.category}
                            <span>{post.category}</span>
                            <span aria-hidden="true">·</span>
                        {/if}
                        <time datetime={post.date}>
                            {formatDate.format(new Date(post.date))}
                        </time>
                        {#if post.readTime}
                            <span aria-hidden="true">·</span>
                            <span>{post.readTime} read</span>
                        {/if}
                    </p>
                </div>
                <span
                    aria-hidden="true"
                    class="hidden size-12 place-items-center rounded-full border transition-colors group-hover:border-foreground group-hover:bg-foreground group-hover:text-background sm:grid"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-5"
                    >
                        <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                </span>
            </li>
        {/each}
    </ol>
</section>
