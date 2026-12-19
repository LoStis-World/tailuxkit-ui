<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogRailPost = {
        title: string;
        href: string;
        category?: string;
        readTime?: string;
        image?: string;
        alt?: string;
    };

    export type BlogRailProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        title?: string;
        link?: { label: string; href: string } | null;
        posts?: BlogRailPost[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Keep reading',
        link = { label: 'All articles', href: '#' },
        posts = [
            {
                title: 'Hill repeats for people who hate hills',
                href: '#',
                category: 'Training',
                readTime: '5 min',
            },
            {
                title: 'What your cadence says, and what it does not',
                href: '#',
                category: 'Research',
                readTime: '7 min',
            },
            {
                title: 'Five loops under 5 km in every big city',
                href: '#',
                category: 'Routes',
                readTime: '4 min',
            },
            {
                title: 'Running with a cold: the neck rule',
                href: '#',
                category: 'Guides',
                readTime: '3 min',
            },
            {
                title: 'Audio cues now speak your pace in 12 languages',
                href: '#',
                category: 'Product',
                readTime: '2 min',
            },
            {
                title: 'The quiet benefits of running the same route',
                href: '#',
                category: 'Essays',
                readTime: '6 min',
            },
        ],
        class: className,
        ...restProps
    }: BlogRailProps = $props();

    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];
</script>

<section
    bind:this={ref}
    data-tlxk="blog-rail"
    {...restProps}
    class={cn('mx-auto max-w-6xl py-16 sm:py-24', className)}
>
    <div
        class="mb-6 flex flex-wrap items-end justify-between gap-4 px-4 sm:px-6"
    >
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if link}
            <a
                href={link.href}
                class="rounded-sm text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {link.label}
            </a>
        {/if}
    </div>
    <ul
        role="list"
        class="flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] sm:scroll-px-6 sm:px-6"
    >
        {#each posts as post, i (post.href + post.title)}
            <li
                data-tlxk="blog-rail-item"
                class="group relative w-64 shrink-0 snap-start rounded-[calc(var(--radius)*1.5)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring sm:w-72"
            >
                {#if post.image}
                    <img
                        src={post.image}
                        alt={post.alt ?? ''}
                        loading="lazy"
                        class="aspect-4/3 w-full rounded-[calc(var(--radius)*1.5)] object-cover"
                    />
                {:else}
                    <div
                        aria-hidden="true"
                        class={cn(
                            'aspect-4/3 w-full rounded-[calc(var(--radius)*1.5)]',
                            tints[i % tints.length],
                        )}
                    ></div>
                {/if}
                <p class="mt-4 flex gap-1.5 text-xs text-muted-foreground">
                    {#if post.category}<span>{post.category}</span>{/if}
                    {#if post.category && post.readTime}<span
                            aria-hidden="true"
                        >
                            ·
                        </span>{/if}
                    {#if post.readTime}<span>{post.readTime} read</span>{/if}
                </p>
                <Heading as="h3" class="mt-1.5 mb-0 text-lg/snug font-semibold">
                    <a
                        href={post.href}
                        class="outline-none after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4"
                    >
                        {post.title}
                    </a>
                </Heading>
            </li>
        {/each}
    </ul>
</section>
