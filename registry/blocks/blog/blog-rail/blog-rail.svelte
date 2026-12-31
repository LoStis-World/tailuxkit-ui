<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogRailPost = {
        title: string;
        href: string;
        category?: string;
        readTime?: string;
        image?: PictureSource;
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
    import { Button } from '@/components/ui/button';
    import * as Carousel from '@/components/carousel';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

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
    class={cn('overflow-x-clip py-20 sm:py-28', className)}
>
    <Carousel.Root label={title}>
        <div
            class="mx-auto mb-10 flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4 sm:px-6"
        >
            <Heading as="h2" class="mb-0">{title}</Heading>
            <div class="flex items-center gap-6">
                {#if link}
                    <a
                        href={link.href}
                        class="shrink-0 rounded-sm font-medium underline underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {link.label}
                    </a>
                {/if}
                <div class="flex gap-2 not-has-enabled:invisible max-sm:hidden">
                    <Carousel.Previous>
                        {#snippet child({ props })}
                            <Button
                                {...props}
                                variant="outline"
                                size="icon-lg"
                                class="rounded-full"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.75"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M19 12H5M11 18l-6-6 6-6" />
                                </svg>
                            </Button>
                        {/snippet}
                    </Carousel.Previous>
                    <Carousel.Next>
                        {#snippet child({ props })}
                            <Button
                                {...props}
                                variant="outline"
                                size="icon-lg"
                                class="rounded-full"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.75"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M5 12h14M13 6l6 6-6 6" />
                                </svg>
                            </Button>
                        {/snippet}
                    </Carousel.Next>
                </div>
            </div>
        </div>
        <Carousel.Content
            class="scroll-px-[max(1rem,calc((100vw-72rem)/2+1.5rem))] px-[max(1rem,calc((100vw-72rem)/2+1.5rem))]"
        >
            {#each posts as post, i (post.href + post.title)}
                <Carousel.Item
                    class="group relative w-72 rounded-[calc(var(--radius)*2)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring sm:w-88"
                >
                    {#if post.image}
                        <div
                            class="min-h-0 aspect-4/3 overflow-clip rounded-[calc(var(--radius)*2)]"
                        >
                            <Picture
                                box={4 / 3}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 22}rem, (min-width: 64rem) ${zoom * 35}vw, (min-width: 48rem) ${zoom * 46}vw, ${zoom * 74}vw`}
                                src={post.image}
                                alt={post.alt ?? ''}
                                loading="lazy"
                                class="size-full object-cover transition-[scale] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-104"
                            />
                        </div>
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'aspect-4/3 w-full rounded-[calc(var(--radius)*2)]',
                                tints[i % tints.length],
                            )}
                        ></div>
                    {/if}
                    <p class="mt-4 flex gap-1.5 text-sm text-muted-foreground">
                        {#if post.category}<span>{post.category}</span>{/if}
                        {#if post.category && post.readTime}<span
                                aria-hidden="true"
                            >
                                ·
                            </span>{/if}
                        {#if post.readTime}<span>
                                {post.readTime} read
                            </span>{/if}
                    </p>
                    <Heading
                        as="h3"
                        class="mt-1.5 mb-0 text-xl/snug font-semibold text-balance"
                    >
                        <a
                            href={post.href}
                            class="outline-none after:absolute after:inset-0 bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-size-[100%_1px] motion-reduce:transition-none"
                        >
                            {post.title}
                        </a>
                    </Heading>
                </Carousel.Item>
            {/each}
        </Carousel.Content>
    </Carousel.Root>
</section>
