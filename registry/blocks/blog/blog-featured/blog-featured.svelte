<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogFeaturedPost = {
        title: string;
        excerpt?: string;
        href: string;
        date: string;
        category?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type BlogFeaturedProps<
        T extends BlogFeaturedPost = BlogFeaturedPost,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        title?: string;
        featured?: T;
        posts?: T[];
        media?: Snippet<[item: T, index: number]>;
        listLabel?: string;
    };
</script>

<script lang="ts" generics="T extends BlogFeaturedPost = BlogFeaturedPost">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'Latest from the blog',
        featured = {
            title: 'What two years of runs taught us about getting faster',
            excerpt:
                'We studied 1.2 million runs logged in Longstride. The clearest pattern: runners who kept most runs easy improved their 10 km time the most.',
            href: '#',
            date: '2026-11-18',
            category: 'Research',
        } as T,
        posts = [
            {
                title: 'Watch sync now covers 40 more models',
                href: '#',
                date: '2026-11-04',
                category: 'Product',
            },
            {
                title: 'A short guide to heart rate zones',
                href: '#',
                date: '2026-10-21',
                category: 'Guides',
            },
            {
                title: 'How a bakery team in Ghent ran its first marathon',
                href: '#',
                date: '2026-10-07',
                category: 'Customers',
            },
        ] as T[],
        listLabel = 'More articles',
        media,
        class: className,
        ...restProps
    }: BlogFeaturedProps<T> = $props();

    const formatDate = new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
        timeZone: 'UTC',
    });

    const stretched =
        'static outline-none after:absolute after:inset-0 bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-size-[100%_1px] motion-reduce:transition-none';
    const focusRing =
        'group relative rounded-[calc(var(--radius)*1.5)] outline-offset-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ring';
</script>

<section
    bind:this={ref}
    data-tlxk="blog-featured"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <Heading as="h2" class="mb-10">{title}</Heading>

    <div class="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <article class={focusRing}>
            {#if media}
                <div
                    class="min-h-0 aspect-16/10 relative w-full overflow-clip rounded-[calc(var(--radius)*2)] [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_img]:transition-[scale] [&_img]:duration-900 [&_img]:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:[&_img]:scale-104"
                >
                    {@render media(featured, -1)}
                </div>
            {:else if featured.image}
                <Picture
                    box={1.6}
                    sizes={(zoom) =>
                        `(min-width: 80rem) ${zoom * 39}rem, (min-width: 64rem) ${zoom * 54}vw, ${zoom * 94}vw`}
                    src={featured.image}
                    alt={featured.alt ?? ''}
                    loading="lazy"
                    class="aspect-16/10 w-full rounded-[calc(var(--radius)*2)] object-cover"
                />
            {:else}
                <div
                    aria-hidden="true"
                    class="aspect-16/10 w-full rounded-[calc(var(--radius)*2)] bg-foreground/10"
                ></div>
            {/if}
            <p
                class="mt-6 flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground"
            >
                {#if featured.category}
                    <span class="font-medium text-primary">
                        {featured.category}
                    </span>
                    <span aria-hidden="true">·</span>
                {/if}
                <time datetime={featured.date}>
                    {formatDate.format(new Date(featured.date))}
                </time>
            </p>
            <Heading as="h3" class="mt-3 mb-0 text-balance">
                <a href={featured.href} class={stretched}>{featured.title}</a>
            </Heading>
            {#if featured.excerpt}
                <p class="mt-4 max-w-2xl text-pretty text-muted-foreground">
                    {featured.excerpt}
                </p>
            {/if}
        </article>

        <div>
            <Heading
                as="h3"
                class="mb-0 border-b pb-4 text-base font-medium text-muted-foreground"
            >
                {listLabel}
            </Heading>
            <ul role="list" class="divide-y">
                {#each posts as post (post.href + post.title)}
                    <li class="py-5">
                        <article class={focusRing}>
                            <p
                                class="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground"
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
                            <Heading as="h4" class="mt-1 mb-0 text-lg/snug">
                                <a href={post.href} class={stretched}>
                                    {post.title}
                                </a>
                            </Heading>
                        </article>
                    </li>
                {/each}
            </ul>
        </div>
    </div>
</section>
