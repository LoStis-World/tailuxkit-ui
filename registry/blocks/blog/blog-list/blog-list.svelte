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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul role="list" class="divide-y border-y">
        {#each posts as post (post.href + post.title)}
            <li>
                <article
                    class="group relative grid gap-2 py-8 outline-offset-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ring sm:grid-cols-[1fr_2fr] sm:gap-8"
                >
                    <p class="text-muted-foreground">
                        <time datetime={post.date}>
                            {formatDate.format(new Date(post.date))}
                        </time>
                    </p>
                    <div>
                        {#if post.category}
                            <p class="mb-1.5 text-sm font-medium text-primary">
                                {post.category}
                            </p>
                        {/if}
                        <Heading
                            as="h3"
                            class="mb-0 text-2xl/snug text-balance"
                        >
                            <a
                                href={post.href}
                                class="static outline-none after:absolute after:inset-0 bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-size-[100%_1px] motion-reduce:transition-none"
                            >
                                {post.title}
                            </a>
                        </Heading>
                        {#if post.excerpt}
                            <p
                                class="mt-2.5 max-w-xl text-pretty text-muted-foreground"
                            >
                                {post.excerpt}
                            </p>
                        {/if}
                    </div>
                </article>
            </li>
        {/each}
    </ul>
</section>
