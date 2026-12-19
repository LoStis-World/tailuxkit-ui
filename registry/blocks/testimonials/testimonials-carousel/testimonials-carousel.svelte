<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type RatedTestimonial = {
        quote: string;
        name: string;
        role?: string;
        avatar?: string;
        rating?: number;
    };

    export type TestimonialsCarouselProps<
        T extends RatedTestimonial = RatedTestimonial,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: T[];
        media?: Snippet<[item: T, index: number]>;
        label?: string;
    };
</script>

<script lang="ts" generics="T extends RatedTestimonial = RatedTestimonial">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import * as Carousel from '@/components/carousel';

    const defaultItems: RatedTestimonial[] = [
        {
            quote: 'Setup took one evening, and that included moving four years of projects.',
            name: 'Tomás Reyes',
            role: 'Web developer',
            rating: 5,
        },
        {
            quote: 'New clients find me through the site now. I barely send cold emails.',
            name: 'Priya Nair',
            role: 'Studio lead, Fieldnote',
            rating: 5,
        },
        {
            quote: 'I add new work from my phone between jobs. It takes two minutes.',
            name: 'Aiko Tanaka',
            role: 'Translator',
            rating: 4,
        },
        {
            quote: 'Private pages for client drafts were the reason I switched.',
            name: 'Lena Fischer',
            role: 'Copywriter',
            rating: 5,
        },
        {
            quote: 'I have not opened the settings since the first week. It just runs.',
            name: 'Sam Okafor',
            role: 'Product designer',
            rating: 5,
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Testimonials',
        title = 'Do not take our word for it',
        description = 'Over a thousand freelancers show their work with YourProject.',
        items = defaultItems as T[],
        label = 'Customer quotes',
        media,
        class: className,
        ...restProps
    }: TestimonialsCarouselProps<T> = $props();

    function initials(name: string): string {
        return name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('');
    }

    const control =
        'grid size-10 place-items-center rounded-full border bg-background text-foreground transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-40';
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-carousel"
    {...restProps}
    class={cn('overflow-x-clip py-16 sm:py-24', className)}
>
    <div
        class="mx-auto flex max-w-2xl flex-col items-center px-4 text-center sm:px-6"
    >
        {#if eyebrow}
            <p
                class="mb-5 rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground"
            >
                {eyebrow}
            </p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <Carousel.Root {label} loop align="center" gap="1.25rem" class="mt-12">
        <Carousel.Content class="py-4">
            {#each items as item, i (item.name)}
                <Carousel.Item
                    class="view-progress basis-[85%] [--view-progress-axis:x] sm:basis-[60%] lg:basis-[36%]"
                >
                    <figure
                        class="flex h-full flex-col gap-6 rounded-3xl border bg-card p-6 text-card-foreground shadow-sm motion-safe:supports-[animation-timeline:view()]:[opacity:calc(1-max(var(--view-progress)-0.5,0.5-var(--view-progress))*1.2)] motion-safe:supports-[animation-timeline:view()]:[scale:calc(1-max(var(--view-progress)-0.5,0.5-var(--view-progress))*0.12)]"
                    >
                        <blockquote class="text-pretty">
                            <p>{item.quote}</p>
                        </blockquote>
                        <figcaption class="mt-auto flex items-center gap-3">
                            {#if media}
                                <div
                                    class="size-10 shrink-0 overflow-clip rounded-full [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                                >
                                    {@render media(item, i)}
                                </div>
                            {:else if item.avatar}
                                <img
                                    src={item.avatar}
                                    alt=""
                                    class="size-10 shrink-0 rounded-full object-cover"
                                />
                            {:else}
                                <span
                                    aria-hidden="true"
                                    class="grid size-10 shrink-0 place-items-center rounded-full bg-muted text-sm font-medium text-muted-foreground"
                                >
                                    {initials(item.name)}
                                </span>
                            {/if}
                            <span class="flex min-w-0 flex-1 flex-col text-sm">
                                <span class="font-medium">{item.name}</span>
                                {#if item.role}
                                    <span class="text-muted-foreground">
                                        {item.role}
                                    </span>
                                {/if}
                            </span>
                            {#if item.rating}
                                <span
                                    class="shrink-0 rounded-full border px-2 py-0.5 text-xs tracking-widest text-primary"
                                >
                                    <span aria-hidden="true">
                                        {'★'.repeat(item.rating)}{'☆'.repeat(
                                            5 - item.rating,
                                        )}
                                    </span>
                                    <span class="sr-only">
                                        {item.rating} out of 5 stars
                                    </span>
                                </span>
                            {/if}
                        </figcaption>
                    </figure>
                </Carousel.Item>
            {/each}
        </Carousel.Content>

        <div class="mt-6 flex justify-center gap-3">
            <Carousel.Previous>
                {#snippet child({ props })}
                    <button {...props} class={control}>
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="size-4"
                        >
                            <path d="m15 18-6-6 6-6" />
                        </svg>
                    </button>
                {/snippet}
            </Carousel.Previous>
            <Carousel.Next>
                {#snippet child({ props })}
                    <button {...props} class={control}>
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="size-4"
                        >
                            <path d="m9 18 6-6-6-6" />
                        </svg>
                    </button>
                {/snippet}
            </Carousel.Next>
        </div>
    </Carousel.Root>
</section>
