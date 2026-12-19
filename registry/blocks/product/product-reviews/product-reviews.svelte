<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProductReview = {
        rating: number;
        title: string;
        body: string;
        name: string;
        date: string;
        dateLabel: string;
        detail?: string;
    };

    export type ProductReviewsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        average?: number;
        total?: string;
        distribution?: number[];
        reviews?: ProductReview[];
        all?: { label: string; href: string } | null;
        ratingLabel?: string;
        starsLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'What owners say',
        average = 4.6,
        total = '214 reviews',
        distribution = [78, 14, 5, 2, 1],
        reviews = [
            {
                rating: 5,
                title: 'Warm light, no glare',
                body: 'I read under it every evening. The shade hides the bulb from every angle I have tried.',
                name: 'Hanne K.',
                date: '2026-11-18',
                dateLabel: '18 Nov 2026',
                detail: 'Oak, large shade',
            },
            {
                rating: 5,
                title: 'Took four minutes to set up',
                body: 'Screw in the stem, click on the shade, done. The cable is long enough to reach the socket behind my sofa.',
                name: 'Marco D.',
                date: '2026-11-02',
                dateLabel: '2 Nov 2026',
                detail: 'Walnut, small shade',
            },
            {
                rating: 4,
                title: 'Lovely, but heavier than I thought',
                body: 'Solid and stable, which is the point. Just do not expect to carry it from room to room every night.',
                name: 'Selin A.',
                date: '2026-10-21',
                dateLabel: '21 Oct 2026',
                detail: 'Oak, medium shade',
            },
        ],
        all = { label: 'Read all reviews', href: '#' },
        ratingLabel = '{rating} out of 5 stars',
        starsLabel = '{stars} stars',
        class: className,
        ...restProps
    }: ProductReviewsProps = $props();

    const rated = (rating: number) =>
        ratingLabel.replace('{rating}', String(rating));
    const star =
        'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z';
</script>

{#snippet stars(rating: number, size: string)}
    <span aria-hidden="true" class="flex gap-0.5">
        {#each { length: 5 } as _, i (i)}
            <svg
                viewBox="0 0 24 24"
                class={cn(
                    size,
                    i < Math.round(rating)
                        ? 'fill-amber-500'
                        : 'fill-foreground/15',
                )}
            >
                <path d={star} />
            </svg>
        {/each}
    </span>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="product-reviews"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="grid gap-12 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <div
            data-tlxk="product-reviews-summary"
            class="lg:sticky lg:top-24 lg:self-start"
        >
            <Heading as="h2" class="mb-0 text-3xl sm:text-4xl">{title}</Heading>
            <div class="mt-6 flex items-center gap-4">
                <p
                    class="font-heading text-6xl font-semibold tracking-tight tabular-nums"
                >
                    {average.toFixed(1)}
                </p>
                <div>
                    {@render stars(average, 'size-5')}
                    <p class="mt-1 text-sm text-muted-foreground">
                        <span class="sr-only">{rated(average)},</span>
                        {total}
                    </p>
                </div>
            </div>
            <ul role="list" class="mt-8 space-y-2.5 text-sm">
                {#each distribution as share, i (i)}
                    <li
                        class="grid grid-cols-[4.5rem_1fr_2.5rem] items-center gap-3"
                    >
                        <span class="text-muted-foreground">
                            {starsLabel.replace('{stars}', String(5 - i))}
                        </span>
                        <span
                            aria-hidden="true"
                            class="h-2 overflow-clip rounded-full bg-foreground/10"
                        >
                            <span
                                class="block h-full rounded-full bg-amber-500"
                                style:width="{Math.min(
                                    100,
                                    Math.max(0, share),
                                )}%"
                            ></span>
                        </span>
                        <span class="text-right tabular-nums">{share}%</span>
                    </li>
                {/each}
            </ul>
            {#if all}
                <Button href={all.href} variant="outline" class="mt-8">
                    {all.label}
                </Button>
            {/if}
        </div>

        <ul role="list" class="divide-y border-y">
            {#each reviews as review (review.name + review.date)}
                <li data-tlxk="product-reviews-review">
                    <article
                        class="grid gap-3 py-8 sm:grid-cols-[10rem_1fr] sm:gap-8"
                    >
                        <div class="text-sm">
                            <p class="font-medium">{review.name}</p>
                            <p class="text-muted-foreground">
                                <time datetime={review.date}>
                                    {review.dateLabel}
                                </time>
                            </p>
                            {#if review.detail}
                                <p class="mt-1 text-muted-foreground">
                                    {review.detail}
                                </p>
                            {/if}
                        </div>
                        <div>
                            {@render stars(review.rating, 'size-4')}
                            <p class="sr-only">{rated(review.rating)}</p>
                            <Heading as="h3" class="mt-3 mb-0 text-lg">
                                {review.title}
                            </Heading>
                            <p class="mt-2 text-pretty text-muted-foreground">
                                {review.body}
                            </p>
                        </div>
                    </article>
                </li>
            {/each}
        </ul>
    </div>
</section>
