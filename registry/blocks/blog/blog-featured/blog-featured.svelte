<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogFeaturedPost = {
        title: string;
        excerpt?: string;
        href: string;
        date: string;
        category?: string;
        image?: string;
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

    let {
        ref = $bindable(null),
        title = 'Latest from the blog',
        featured = {
            title: 'What two years of runs taught us about getting faster',
            excerpt:
                'We studied 1.2 million runs logged in YourProject. The clearest pattern: runners who kept most runs easy improved their 10 km time the most.',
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
        'static outline-none after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4';
    const focusRing =
        'group relative rounded-[calc(var(--radius)*1.5)] outline-offset-4 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ring';
</script>

<section
    bind:this={ref}
    data-tlxk="blog-featured"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <Heading as="h2" class="mb-10">{title}</Heading>

    <div class="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
        <article class={focusRing}>
            {#if media}
                <div
                    class="aspect-16/9 w-full overflow-clip rounded-[calc(var(--radius)*1.5)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {@render media(featured, -1)}
                </div>
            {:else if featured.image}
                <img
                    src={featured.image}
                    alt={featured.alt ?? ''}
                    loading="lazy"
                    class="aspect-16/9 w-full rounded-[calc(var(--radius)*1.5)] object-cover"
                />
            {:else}
                <div
                    aria-hidden="true"
                    class="aspect-16/9 w-full rounded-[calc(var(--radius)*1.5)] bg-foreground/10"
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
            <Heading
                as="h3"
                class="mt-3 mb-0 text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)]/[1.15] text-balance"
            >
                <a href={featured.href} class={stretched}>{featured.title}</a>
            </Heading>
            {#if featured.excerpt}
                <p
                    class="mt-4 max-w-2xl text-lg text-pretty text-muted-foreground"
                >
                    {featured.excerpt}
                </p>
            {/if}
        </article>

        <div>
            <Heading
                as="h3"
                class="mb-2 text-sm font-medium tracking-wide text-muted-foreground uppercase"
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
