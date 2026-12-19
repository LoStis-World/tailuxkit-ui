<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type RatedReview = {
        quote: string;
        name: string;
        role?: string;
        rating: number;
    };

    export type TestimonialsRatingProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        score?: number;
        count?: string;
        link?: { label: string; href: string } | null;
        items?: RatedReview[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Rating } from '@/components/rating';

    let {
        ref = $bindable(null),
        eyebrow = 'Reviews',
        title = 'Guests write about the quiet, the beds and the breakfast',
        score = 4.8,
        count = 'from 1,240 reviews',
        link = { label: 'Read all reviews', href: '#' },
        items = [
            {
                quote: 'The quietest night I have had in a city. Thick walls, heavy curtains and a bed I wanted to take home.',
                name: 'Maren Holt',
                role: 'Stayed 3 nights',
                rating: 5,
            },
            {
                quote: 'Breakfast is served until eleven and nobody rushes you. The bread comes from the bakery next door.',
                name: 'Tomás Reyes',
                role: 'Stayed 2 nights',
                rating: 5,
            },
            {
                quote: 'Small rooms, but everything has its place. The staff left a map with their own favourite bars.',
                name: 'Aiko Tanaka',
                role: 'Stayed 4 nights',
                rating: 4,
            },
        ],
        class: className,
        ...restProps
    }: TestimonialsRatingProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-rating"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div class="max-w-2xl">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>

        <div class="flex flex-col gap-2 md:items-end">
            <p class="flex items-baseline gap-1">
                <span
                    class="font-heading text-6xl font-semibold tracking-tight tabular-nums"
                >
                    {score.toFixed(1)}
                </span>
                <span class="text-xl text-muted-foreground">/5</span>
                <span class="sr-only">average rating</span>
            </p>
            <Rating value={score} aria-hidden="true" class="text-xl" />
            {#if count}
                <p class="text-sm text-muted-foreground">{count}</p>
            {/if}
            {#if link}
                <a
                    href={link.href}
                    class="text-sm font-medium underline-offset-4 hover:underline"
                >
                    {link.label}
                    <span aria-hidden="true">→</span>
                </a>
            {/if}
        </div>
    </div>

    <ul role="list" class="mt-12 grid gap-5 md:grid-cols-3">
        {#each items as item (item.name)}
            <li>
                <figure
                    class="flex h-full flex-col rounded-[calc(var(--radius)*1.5)] border bg-card p-6 text-card-foreground"
                >
                    <Rating value={item.rating} class="text-base" />
                    <blockquote class="mt-4 flex-1 text-pretty">
                        <p>“{item.quote}”</p>
                    </blockquote>
                    <figcaption class="mt-6 text-sm">
                        <span class="font-medium">{item.name}</span>
                        {#if item.role}
                            <span class="block text-muted-foreground">
                                {item.role}
                            </span>
                        {/if}
                    </figcaption>
                </figure>
            </li>
        {/each}
    </ul>
</section>
