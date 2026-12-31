<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogPost = {
        title: string;
        excerpt: string;
        href: string;
        date: string;
        category?: string;
        author?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type BlogLink = { label: string; href: string };

    export type BlogCardsProps<T extends BlogPost = BlogPost> = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        link?: BlogLink | null;
        posts?: T[];
        media?: Snippet<[item: T, index: number]>;
    };
</script>

<script lang="ts" generics="T extends BlogPost = BlogPost">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const defaultPosts: BlogPost[] = [
        {
            title: 'Why we plan long runs on Sundays',
            excerpt:
                'We looked at two years of logged runs. The day you run matters more than how far you go.',
            href: '#',
            date: '2026-11-18',
            category: 'Research',
            author: 'Priya Nair',
        },
        {
            title: 'Watch sync now covers 40 more models',
            excerpt:
                'Runs from smaller watch brands now land in Longstride on their own.',
            href: '#',
            date: '2026-11-04',
            category: 'Product',
            author: 'Tomás Reyes',
        },
        {
            title: 'A short guide to heart rate zones',
            excerpt:
                'What each zone is for, how to find yours, and why most runs should feel easy.',
            href: '#',
            date: '2026-10-21',
            category: 'Guides',
            author: 'Aiko Tanaka',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Blog',
        title = 'Notes from the team',
        description = 'Product news, research and guides for people who run.',
        link = { label: 'All articles', href: '#' },
        posts = defaultPosts as T[],
        media,
        class: className,
        ...restProps
    }: BlogCardsProps<T> = $props();

    const formatDate = new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
        timeZone: 'UTC',
    });

    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];
</script>

<section
    bind:this={ref}
    data-tlxk="blog-cards"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 flex flex-wrap items-end justify-between gap-6">
        <div class="max-w-2xl">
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
        {#if link}
            <a
                href={link.href}
                class="group/all inline-flex items-center gap-2 rounded-sm font-medium outline-none hover:underline hover:underline-offset-4 focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {link.label}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="size-4 transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/all:translate-x-1 motion-reduce:transition-none"
                >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </a>
        {/if}
    </div>

    <ul role="list" class="grid gap-x-6 gap-y-12 md:grid-cols-3">
        {#each posts as post, i (post.href + post.title)}
            <li>
                <article
                    class="group relative flex h-full flex-col rounded-[calc(var(--radius)*2)] outline-offset-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ring"
                >
                    {#if media}
                        <div
                            class="min-h-0 aspect-4/5 relative w-full overflow-clip rounded-[calc(var(--radius)*2)] [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_img]:transition-[scale] [&_img]:duration-900 [&_img]:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:[&_img]:scale-104"
                        >
                            {@render media(post, i)}
                        </div>
                    {:else if post.image}
                        <Picture
                            box={4 / 5}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 22}rem, (min-width: 48rem) ${zoom * 31}vw, ${zoom * 92}vw`}
                            src={post.image}
                            alt={post.alt ?? ''}
                            loading="lazy"
                            class="aspect-4/5 w-full rounded-[calc(var(--radius)*2)] object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'aspect-4/5 w-full rounded-[calc(var(--radius)*2)]',
                                tints[i % tints.length],
                            )}
                        ></div>
                    {/if}
                    <p
                        class="mt-5 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground"
                    >
                        {#if post.category}
                            <span class="font-medium text-primary">
                                {post.category}
                            </span>
                            <span aria-hidden="true">·</span>
                        {/if}
                        <time datetime={post.date}>
                            {formatDate.format(new Date(post.date))}
                        </time>
                    </p>
                    <Heading
                        as="h3"
                        class="mt-2 mb-0 text-xl/snug text-balance"
                    >
                        <a
                            href={post.href}
                            class="static outline-none after:absolute after:inset-0 bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-size-[100%_1px] motion-reduce:transition-none"
                        >
                            {post.title}
                        </a>
                    </Heading>
                    <p class="mt-2 text-pretty text-muted-foreground">
                        {post.excerpt}
                    </p>
                    {#if post.author}
                        <p class="mt-auto pt-4 text-sm font-medium">
                            {post.author}
                        </p>
                    {/if}
                </article>
            </li>
        {/each}
    </ul>
</section>
