<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogListPost = {
        title: string;
        excerpt?: string;
        href: string;
        date: string;
        category?: string;
    };

    export type BlogListProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        posts?: BlogListPost[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Journal',
        title = 'Writing',
        description = 'Notes on building a calm software company, about once a month.',
        posts = [
            {
                title: 'Why we plan long runs on Sundays',
                excerpt: 'The day you run matters more than how far you go.',
                href: '#',
                date: '2026-11-18',
                category: 'Research',
            },
            {
                title: 'Watch sync now covers 40 more models',
                excerpt:
                    'Runs from smaller watch brands now sync on their own.',
                href: '#',
                date: '2026-11-04',
                category: 'Product',
            },
            {
                title: 'A short guide to heart rate zones',
                excerpt: 'What each zone is for and how to find yours.',
                href: '#',
                date: '2026-10-21',
                category: 'Guides',
            },
            {
                title: 'How a bakery team in Ghent ran its first marathon',
                excerpt:
                    'Three ovens, twelve bakers and one training plan for all of them.',
                href: '#',
                date: '2026-10-07',
                category: 'Customers',
            },
        ],
        class: className,
        ...restProps
    }: BlogListProps = $props();

    const formatDate = new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
        timeZone: 'UTC',
    });
</script>

<section
    bind:this={ref}
    data-tlxk="blog-list"
    {...restProps}
    class={cn('mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-12">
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

    <ul role="list" class="divide-y border-y">
        {#each posts as post (post.href + post.title)}
            <li>
                <article
                    class="group relative grid gap-2 py-6 outline-offset-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ring sm:grid-cols-[9rem_1fr] sm:gap-8"
                >
                    <p class="text-sm text-muted-foreground sm:pt-1">
                        <time datetime={post.date}>
                            {formatDate.format(new Date(post.date))}
                        </time>
                    </p>
                    <div>
                        {#if post.category}
                            <p class="mb-1 text-sm font-medium text-primary">
                                {post.category}
                            </p>
                        {/if}
                        <Heading as="h3" class="mb-0 text-xl/snug">
                            <a
                                href={post.href}
                                class="static outline-none after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4"
                            >
                                {post.title}
                            </a>
                        </Heading>
                        {#if post.excerpt}
                            <p class="mt-2 text-pretty text-muted-foreground">
                                {post.excerpt}
                            </p>
                        {/if}
                    </div>
                </article>
            </li>
        {/each}
    </ul>
</section>
