<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogMosaicPost = {
        title: string;
        href: string;
        date: string;
        category?: string;
        excerpt?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type BlogMosaicProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        posts?: BlogMosaicPost[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Journal',
        title = 'This week on the blog',
        posts = [
            {
                title: 'We ran every street in one town. Here is the map.',
                excerpt:
                    'Three runners, 412 streets and one very patient spreadsheet.',
                href: '#',
                date: '2026-11-26',
                category: 'Story',
            },
            {
                title: 'Strides: the ten-second habit',
                href: '#',
                date: '2026-11-24',
                category: 'Training',
            },
            {
                title: 'Heart rate drift on hot days',
                href: '#',
                date: '2026-11-21',
                category: 'Research',
            },
            {
                title: 'Shared routes for running clubs',
                href: '#',
                date: '2026-11-19',
                category: 'Product',
            },
            {
                title: 'A cold-weather layering cheat sheet',
                href: '#',
                date: '2026-11-15',
                category: 'Guides',
            },
        ],
        class: className,
        ...restProps
    }: BlogMosaicProps = $props();

    const formatDate = new Intl.DateTimeFormat('en', {
        dateStyle: 'medium',
        timeZone: 'UTC',
    });

    const surfaces = [
        'bg-muted',
        'bg-primary text-primary-foreground',
        'border bg-card',
        'bg-foreground text-background',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="blog-mosaic"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <ul
        role="list"
        class="grid gap-1 overflow-clip rounded-[calc(var(--radius)*2.5)] sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2"
    >
        {#each posts as post, i (post.href + post.title)}
            <li
                data-tlxk="blog-mosaic-item"
                class={cn(
                    'group relative isolate flex min-h-60 flex-col overflow-clip p-6 has-focus-visible:outline-2 has-focus-visible:-outline-offset-4 has-focus-visible:outline-current',
                    i === 0
                        ? 'min-h-[30rem] justify-end sm:p-8 bg-foreground/10 sm:col-span-2 lg:row-span-2'
                        : surfaces[(i - 1) % surfaces.length],
                    i === 0 &&
                        post.image &&
                        'after:absolute after:inset-0 after:-z-1 after:bg-linear-to-t after:from-black/70 after:to-transparent',
                )}
            >
                {#if i === 0 && post.image}
                    <Picture
                        box={3 / 4}
                        sizes={(zoom) =>
                            `(min-width: 80rem) ${zoom * 34.5}rem, (min-width: 64rem) ${zoom * 48}vw, (min-width: 48rem) 94vw, ${zoom * 94}vw`}
                        src={post.image}
                        alt={post.alt ?? ''}
                        loading="lazy"
                        class="absolute inset-0 -z-1 size-full object-cover transition-[scale] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-104"
                    />
                {/if}
                <div
                    class={cn('mt-auto', i === 0 && post.image && 'text-white')}
                >
                    <p class="text-sm opacity-90">
                        {#if post.category}
                            {post.category}<span
                                aria-hidden="true"
                                class="mx-1"
                            >
                                ·
                            </span>
                        {/if}
                        <time datetime={post.date}>
                            {formatDate.format(new Date(post.date))}
                        </time>
                    </p>
                    <Heading
                        as="h3"
                        class={cn(
                            'mt-2 mb-0 font-semibold tracking-tight text-balance text-current',
                            i === 0 ? 'text-3xl sm:text-4xl' : 'text-xl/snug',
                        )}
                    >
                        <a
                            href={post.href}
                            class="outline-none after:absolute after:inset-0 bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-size-[100%_1px] motion-reduce:transition-none"
                        >
                            {post.title}
                        </a>
                    </Heading>
                    {#if i === 0 && post.excerpt}
                        <p class="mt-3 max-w-md text-pretty opacity-90">
                            {post.excerpt}
                        </p>
                    {/if}
                </div>
            </li>
        {/each}
    </ul>
</section>
