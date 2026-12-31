<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogQuoteProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        quote?: string;
        author?: string;
        role?: string;
        post?: { title: string; href: string; readingTime?: string };
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'From the blog',
        quote = 'I stopped checking my pace on easy days. Three months later I ran my fastest 10k.',
        author = 'Sara Lindholm',
        role = 'Coach, 14 marathons',
        post = {
            title: 'Slow down to get faster: a winter of easy runs',
            href: '#',
            readingTime: '8 min read',
        },
        media,
        class: className,
        ...restProps
    }: BlogQuoteProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="blog-quote"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-28 md:grid-cols-[3fr_2fr] md:items-center',
        className,
    )}
>
    <article data-tlxk="blog-quote-article" class="group/post relative">
        {#if eyebrow}
            <p class="mb-6 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <figure>
            <blockquote
                class="font-heading text-[clamp(1.75rem,1.2rem+2.2vw,3rem)]/[1.15] font-medium tracking-tight text-balance"
            >
                <p>{quote}</p>
            </blockquote>
            <figcaption class="mt-6">
                <span class="font-semibold">{author}</span>
                {#if role}
                    <span class="block text-muted-foreground">{role}</span>
                {/if}
            </figcaption>
        </figure>
        {#if post}
            <div class="mt-10 border-t pt-6">
                <Heading as="h3" class="mb-0 text-lg font-semibold text-pretty">
                    <a
                        href={post.href}
                        class="outline-none after:absolute after:inset-0 bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/post:bg-size-[100%_1px] motion-reduce:transition-none focus-visible:underline"
                    >
                        {post.title}
                    </a>
                </Heading>
                {#if post.readingTime}
                    <p class="mt-1 text-sm text-muted-foreground">
                        {post.readingTime}
                    </p>
                {/if}
            </div>
        {/if}
    </article>
    <div
        data-tlxk="blog-quote-media"
        class="relative min-h-0 aspect-[4/5] overflow-clip rounded-[calc(var(--radius)*2.5)] bg-[oklch(0.88_0_0)] dark:bg-[oklch(0.3_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
    >
        {#if media}
            {@render media()}
        {:else}
            <div aria-hidden="true" class="absolute inset-0">
                <span
                    class="absolute inset-x-0 bottom-0 h-1/3 bg-[oklch(0.8_0_0)] dark:bg-[oklch(0.36_0_0)]"
                ></span>
                <span
                    class="absolute bottom-1/3 left-[20%] h-[2px] w-[60%] bg-[oklch(0.72_0_0)] dark:bg-[oklch(0.42_0_0)]"
                ></span>
            </div>
        {/if}
    </div>
</section>
