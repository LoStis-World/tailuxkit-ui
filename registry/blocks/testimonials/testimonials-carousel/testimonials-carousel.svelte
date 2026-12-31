<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type RatedTestimonial = {
        quote: string;
        name: string;
        role?: string;
        avatar?: PictureSource;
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
    import { Picture } from '@/components/picture';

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
        eyebrow = 'After the first month',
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
        'grid size-14 place-items-center rounded-full border bg-card text-foreground transition-colors duration-300 outline-none hover:bg-foreground hover:text-background focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-40';
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-carousel"
    {...restProps}
    class={cn('overflow-x-clip py-20 sm:py-28', className)}
>
    <Carousel.Root {label} loop align="center" gap="0.75rem">
        <div
            class="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-x-10 gap-y-8 px-4 sm:px-6"
        >
            <div class="max-w-3xl">
                {#if eyebrow}
                    <p class="mb-5 text-sm font-medium text-muted-foreground">
                        {eyebrow}
                    </p>
                {/if}<Heading
                    display
                    as="h2"
                    class="mb-0 max-w-5xl text-balance"
                >
                    {title}
                </Heading>
                {#if description}
                    <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                        {description}
                    </p>
                {/if}
            </div>
            <div class="flex gap-2">
                <Carousel.Previous>
                    {#snippet child({ props })}
                        <button {...props} class={control}>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="size-5"
                            >
                                <path d="M19 12H5M11 18l-6-6 6-6" />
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
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="size-5"
                            >
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </button>
                    {/snippet}
                </Carousel.Next>
            </div>
        </div>
        <Carousel.Content class="mt-12 sm:mt-16">
            {#each items as item, i (item.name)}
                <Carousel.Item
                    class="view-progress basis-[85%] [--view-progress-axis:x] sm:basis-[54%] lg:basis-[34%]"
                >
                    <figure
                        class="flex h-full min-h-64 flex-col justify-between gap-12 rounded-[calc(var(--radius)*3)] bg-muted p-7 motion-safe:supports-[animation-timeline:view()]:scale-[calc(1-max(var(--view-progress)-0.5,0.5-var(--view-progress))*0.3)] sm:p-8"
                    >
                        <blockquote class="text-pretty">
                            <p>{item.quote}</p>
                        </blockquote>
                        <figcaption
                            class="flex flex-wrap items-center gap-x-4 gap-y-3"
                        >
                            {#if media}
                                <div
                                    class="size-12 shrink-0 overflow-clip rounded-full [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                                >
                                    {@render media(item, i)}
                                </div>
                            {:else if item.avatar}
                                <Picture
                                    sizes="3rem"
                                    src={item.avatar}
                                    alt=""
                                    class="size-12 shrink-0 rounded-full object-cover"
                                />
                            {:else}
                                <span
                                    aria-hidden="true"
                                    class="grid size-12 shrink-0 place-items-center rounded-full bg-current/10 text-sm font-medium"
                                >
                                    {initials(item.name)}
                                </span>
                            {/if}
                            <span class="flex min-w-0 flex-1 flex-col">
                                <span class="font-medium">{item.name}</span>
                                {#if item.role}<span
                                        class="text-sm text-muted-foreground"
                                    >
                                        {item.role}
                                    </span>{/if}
                            </span>
                            {#if item.rating}
                                <span
                                    class="shrink-0 tracking-widest text-primary"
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
    </Carousel.Root>
</section>
