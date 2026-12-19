<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type Testimonial = {
        quote: string;
        name: string;
        role?: string;
        avatar?: string;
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

    function initials(name: string): string {
        return name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('');
    }
</script>

{#snippet portrait(item: T, size: string)}
    {#if media}
        <div
            class={cn(
                'overflow-clip rounded-2xl shadow-lg [&_img]:size-full [&_img]:object-cover [&_picture]:contents',
                size,
            )}
        >
            {@render media(item, items.indexOf(item))}
        </div>
    {:else if item.avatar}
        <img
            src={item.avatar}
            alt=""
            class={cn('rounded-2xl object-cover shadow-lg', size)}
        />
    {:else}
        <span
            aria-hidden="true"
            class={cn(
                'grid place-items-center rounded-2xl bg-linear-to-br from-primary to-primary/60 font-heading text-2xl font-semibold text-primary-foreground shadow-lg',
                size,
            )}
        >
            {initials(item.name)}
        </span>
    {/if}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="testimonials-spotlight"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <Carousel.Root {label} loop gap="2rem">
        <Carousel.Content>
            {#each items as item (item.name)}
                <Carousel.Item class="basis-full">
                    <div
                        class="grid items-center gap-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16"
                    >
                        <div
                            aria-hidden="true"
                            class="hidden grid-cols-3 gap-3 [mask-image:radial-gradient(closest-side,#000_45%,transparent)] md:grid"
                        >
                            {#each Array.from({ length: 9 }, (_, i) => i) as tile (tile)}
                                {#if tile === 4}
                                    {@render portrait(
                                        item,
                                        'aspect-square w-full',
                                    )}
                                {:else}
                                    <span
                                        class="aspect-square rounded-2xl border bg-muted/50"
                                    ></span>
                                {/if}
                            {/each}
                        </div>
                        <figure>
                            <span class="md:hidden">
                                {@render portrait(item, 'mb-6 size-16 text-lg')}
                            </span>
                            <svg
                                viewBox="0 0 32 24"
                                aria-hidden="true"
                                class="h-8 w-10 fill-muted-foreground/40"
                            >
                                <path
                                    d="M0 24V13.4C0 5.6 4.5 1.2 12 0l1.3 3.4C9 4.6 7 7.2 6.8 10.6H12V24H0Zm18 0V13.4C18 5.6 22.5 1.2 30 0l1.3 3.4c-4.3 1.2-6.3 3.8-6.5 7.2H30V24H18Z"
                                />
                            </svg>
                            <blockquote
                                class="font-heading mt-6 text-xl/relaxed text-pretty sm:text-2xl/relaxed"
                            >
                                <p>{item.quote}</p>
                            </blockquote>
                            <figcaption
                                class="mt-6 text-sm text-muted-foreground"
                            >
                                <span class="font-medium text-foreground">
                                    {item.name}
                                </span>{#if item.role}, {item.role}{/if}
                            </figcaption>
                        </figure>
                    </div>
                </Carousel.Item>
            {/each}
        </Carousel.Content>

        {#if items.length > 1}
            <div class="mt-8 flex gap-2 md:ml-[calc(min(20rem,40%)+4rem)]">
                <Carousel.Previous>
                    {#snippet child({ props })}
                        <button
                            {...props}
                            class="grid size-9 place-items-center rounded-full border bg-background transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-40"
                        >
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
                                <path d="M19 12H5M11 18l-6-6 6-6" />
                            </svg>
                        </button>
                    {/snippet}
                </Carousel.Previous>
                <Carousel.Next>
                    {#snippet child({ props })}
                        <button
                            {...props}
                            class="grid size-9 place-items-center rounded-full border bg-background transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:opacity-40"
                        >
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
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </button>
                    {/snippet}
                </Carousel.Next>
            </div>
        {/if}
    </Carousel.Root>
</section>
