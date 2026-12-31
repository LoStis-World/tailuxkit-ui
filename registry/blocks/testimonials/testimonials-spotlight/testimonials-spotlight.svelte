<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type Testimonial = {
        quote: string;
        name: string;
        role?: string;
        avatar?: PictureSource;
    };

    export type TestimonialsSpotlightProps<
        T extends Testimonial = Testimonial,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        items?: T[];
        media?: Snippet<[item: T, index: number]>;
        label?: string;
    };
</script>

<script lang="ts" generics="T extends Testimonial = Testimonial">
    import { cn } from '@/lib/utils.js';
    import * as Carousel from '@/components/carousel';
    import { Picture } from '@/components/picture';

    const defaultItems: Testimonial[] = [
        {
            quote: 'We spent two evenings a month keeping our website up to date. Since we switched, that time goes back into client work, and we wish we had done it a year earlier.',
            name: 'Lena Fischer',
            role: 'Founder, Fischer & Berg',
        },
        {
            quote: 'Our old site sent us a list of broken links every quarter. This year the list was empty.',
            name: 'Tomás Reyes',
            role: 'Web developer',
        },
        {
            quote: 'The case studies read like we wrote them ourselves. Clients get in touch sooner, and first calls start further along.',
            name: 'Priya Nair',
            role: 'Studio lead, Fieldnote',
        },
    ];

    let {
        ref = $bindable(null),
        items = defaultItems as T[],
        label = 'Customer quotes',
        media,
        class: className,
        ...restProps
    }: TestimonialsSpotlightProps<T> = $props();

    const control =
        'grid size-14 place-items-center rounded-full border bg-card text-foreground transition-colors duration-300 outline-none hover:bg-foreground hover:text-background focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-40';

    function initials(name: string): string {
        return name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('');
    }
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-spotlight"
    {...restProps}
    class={cn('overflow-x-clip py-20 sm:py-28', className)}
>
    <Carousel.Root {label} loop align="center" gap="0rem">
        <Carousel.Content>
            {#each items as item, i (item.name)}
                <Carousel.Item
                    class="view-progress basis-[82%] [--spot:0] [--view-progress-axis:x] motion-safe:supports-[animation-timeline:view()]:[--spot:max(var(--view-progress)-0.5,0.5-var(--view-progress))] md:basis-[44%]"
                >
                    <figure class="flex flex-col items-center text-center">
                        <div
                            class="flex size-[min(58vw,20rem)] scale-[calc(1-var(--spot)*1.7)] items-center justify-center overflow-clip rounded-full bg-muted font-heading text-7xl font-semibold tracking-tight opacity-[calc(1-var(--spot)*1.6)] grayscale-[calc(var(--spot)*3)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {#if media}
                                {@render media(item, i)}
                            {:else if item.avatar}
                                <Picture
                                    box={1}
                                    sizes={(zoom) =>
                                        `(min-width: 80rem) ${zoom * 20}rem, (min-width: 40rem) ${zoom * 42}vw, ${zoom * 58}vw`}
                                    src={item.avatar}
                                    alt=""
                                />
                            {:else}
                                <span aria-hidden="true">
                                    {initials(item.name)}
                                </span>
                            {/if}
                        </div>
                        <blockquote
                            class="mt-10 max-w-2xl px-2 font-heading text-[clamp(1.25rem,1.05rem+0.9vw,1.875rem)]/[1.3] font-medium tracking-tight text-balance opacity-[calc(1-var(--spot)*5)] sm:mt-14"
                        >
                            <p>{item.quote}</p>
                        </blockquote>
                        <figcaption
                            class="mt-7 opacity-[calc(1-var(--spot)*5)]"
                        >
                            <span class="font-medium">{item.name}</span>
                            {#if item.role}<span
                                    class="block text-muted-foreground"
                                >
                                    {item.role}
                                </span>{/if}
                        </figcaption>
                    </figure>
                </Carousel.Item>
            {/each}
        </Carousel.Content>
        {#if items.length > 1}
            <div class="mt-10 flex justify-center gap-2">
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
        {/if}
    </Carousel.Root>
</section>
