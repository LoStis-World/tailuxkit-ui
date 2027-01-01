<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContentQuoteProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        quote?: string;
        author?: string;
        role?: string;
        source?: { label: string; href: string } | null;
        image?: PictureSource;
        imageAlt?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        quote = 'I have asked the sea for the time for forty years. Now my granddaughter asks her phone, and they agree.',
        author = 'Torvald Aas',
        role = 'Harbor pilot, retired',
        source = { label: 'Read his story', href: '#' },
        image,
        imageAlt = '',
        media,
        class: className,
        ...restProps
    }: ContentQuoteProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="content-quote"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <svg aria-hidden="true" width="0" height="0" class="absolute">
        <clipPath
            id="{uid}-mark"
            clipPathUnits="objectBoundingBox"
            transform="scale(0.01 0.0125)"
        >
            <path
                d="M39 0 46 10C31 17 24 25 23 35 36 35 46 44 46 57.500 46 70 36 80 23 80 9 80 0 69 0 52 0 27 15 9 39 0ZM93 0 100 10C85 17 78 25 77 35 90 35 100 44 100 57.500 100 70 90 80 77 80 63 80 54 69 54 52 54 27 69 9 93 0Z"
            />
        </clipPath>
    </svg>
    <div class="grid items-center gap-x-16 gap-y-10 md:grid-cols-[2fr_3fr]">
        <div
            data-tlxk="content-quote-mark"
            style:--mark="url(#{uid}-mark)"
            class="aspect-[5/4] w-[min(18rem,80%)] [clip-path:var(--mark)] bg-[oklch(0.82_0_0)] md:w-full dark:bg-[oklch(0.36_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
        >
            {#if media}
                {@render media()}
            {:else if image}
                <Picture
                    src={image}
                    alt={imageAlt}
                    box={5 / 4}
                    sizes={(zoom) =>
                        `(min-width: 72rem) ${zoom * 26}rem, (min-width: 48rem) ${zoom * 36}vw, ${zoom * 18}rem`}
                    loading="lazy"
                />
            {/if}
        </div>
        <figure>
            <blockquote
                class="font-heading text-[clamp(1.75rem,1.2rem+2.2vw,3rem)]/[1.15] font-medium tracking-tight text-balance"
            >
                <p>{quote}</p>
            </blockquote>
            <figcaption
                class="mt-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4"
            >
                <p class="font-semibold">
                    {author}
                    {#if role}
                        <span class="block font-normal text-muted-foreground">
                            {role}
                        </span>
                    {/if}
                </p>
                {#if source}
                    <a
                        href={source.href}
                        class="rounded-sm font-medium underline decoration-foreground/30 underline-offset-4 transition-colors outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {source.label}
                    </a>
                {/if}
            </figcaption>
        </figure>
    </div>
</section>
