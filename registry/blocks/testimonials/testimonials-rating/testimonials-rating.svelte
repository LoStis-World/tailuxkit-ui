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
                quote: 'Small rooms, but everything has its place. The staff left a map with their own favorite bars.',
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
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if eyebrow}
        <p class="mb-5 text-sm font-medium text-muted-foreground">
            {eyebrow}
        </p>
    {/if}<Heading display as="h2" class="mb-0 max-w-5xl text-balance">
        {title}
    </Heading>
    <div
        class="mt-14 grid gap-14 sm:mt-20 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-24"
    >
        <div class="view-track lg:sticky lg:top-28 lg:self-start">
            <p>
                <span
                    class="block font-heading text-[clamp(8rem,5rem+15vw,18rem)]/[0.8] font-semibold tracking-tighter tabular-nums"
                >
                    {score.toFixed(1)}
                </span>
                <span class="sr-only">out of 5, average rating</span>
            </p>
            <Rating
                value={score}
                aria-hidden="true"
                class="mt-8 text-[clamp(2.25rem,1.6rem+2.8vw,3.75rem)] view-steps [--clip-from:inset(0_100%_0_0)] [--clip-to:inset(0)] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.15] [--view-steps:view-clip] [--view-to:0.42]"
            />
            <p
                class="mt-5 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-muted-foreground"
            >
                {#if count}{count}{/if}
                {#if link}
                    <a
                        href={link.href}
                        class="rounded-sm font-medium text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors duration-300 outline-none hover:decoration-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {link.label}
                    </a>
                {/if}
            </p>
        </div>
        <ul role="list" class="divide-y border-t lg:mt-3">
            {#each items as item (item.name)}
                <li>
                    <figure class="py-8">
                        <blockquote class="leading-relaxed text-pretty">
                            <p>{item.quote}</p>
                        </blockquote>
                        <figcaption
                            class="mt-5 flex flex-wrap items-center text-sm justify-between gap-x-6 gap-y-2"
                        >
                            <span>
                                <span class="font-medium">
                                    {item.name}
                                </span>{#if item.role}<span
                                        class="text-muted-foreground"
                                    >
                                        , {item.role}
                                    </span>{/if}
                            </span>
                            <Rating value={item.rating} class="text-base" />
                        </figcaption>
                    </figure>
                </li>
            {/each}
        </ul>
    </div>
</section>
