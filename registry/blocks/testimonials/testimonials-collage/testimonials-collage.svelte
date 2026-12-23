<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CollageTestimonial = {
        quote: string;
        name: string;
        role?: string;
        avatar?: string;
        rating?: number;
    };

    export type CollageFeature = CollageTestimonial & {
        company?: string;
    };

    export type TestimonialsCollageProps<
        T extends CollageTestimonial = CollageTestimonial,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        items?: T[];
        media?: Snippet<[item: T, index: number]>;
        featured?: T & { company?: string };
    };
</script>

<script lang="ts" generics="T extends CollageTestimonial = CollageTestimonial">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    const defaultItems: CollageTestimonial[] = [
        {
            quote: 'Clients book a call from the site now. I stopped sending my portfolio as a PDF.',
            name: 'Kira Novak',
            role: '@kiranovak',
            rating: 4,
        },
        {
            quote: '@yourproject got me a booking while I was on holiday. The shoot was planned before I was back.',
            name: 'Jonas Weber',
            role: 'Photographer',
        },
        {
            quote: 'Four years of projects came over from my old site without a single broken image.',
            name: 'Mara Lindqvist',
            role: 'Illustrator',
        },
    ];

    const defaultFeatured: CollageFeature = {
        quote: 'YourProject gave us back the week we used to lose on our website every quarter. New work goes up in minutes, pages load fast, and clients find what they came for.',
        name: 'Priya Nair',
        role: 'Studio lead',
        company: 'Fieldnote',
    };

    let {
        ref = $bindable(null),
        eyebrow = 'Testimonials',
        title = 'Kind words from people who show their work',
        items = defaultItems as T[],
        featured = defaultFeatured as T & { company?: string },
        media,
        class: className,
        ...restProps
    }: TestimonialsCollageProps<T> = $props();

    function initials(name: string): string {
        return name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('');
    }

    function mentions(quote: string): { text: string; mention: boolean }[] {
        return quote
            .split(/(@\w+)/)
            .filter(Boolean)
            .map((text) => ({ text, mention: text.startsWith('@') }));
    }
</script>

{#snippet person(item: T, size: string)}
    {#if media}
        <div
            class={cn(
                'shrink-0 overflow-clip rounded-full [&_img]:size-full [&_img]:object-cover [&_picture]:contents',
                size,
            )}
        >
            {@render media(item, items.indexOf(item))}
        </div>
    {:else if item.avatar}
        <img
            src={item.avatar}
            alt=""
            class={cn('shrink-0 rounded-full object-cover', size)}
        />
    {:else}
        <span
            aria-hidden="true"
            class={cn(
                'grid shrink-0 place-items-center rounded-full bg-muted font-medium text-muted-foreground',
                size,
            )}
        >
            {initials(item.name)}
        </span>
    {/if}
{/snippet}

{#snippet stars(rating: number)}
    <span class="text-sm tracking-wider text-primary">
        <span aria-hidden="true" class="inline-flex">
            {'★'.repeat(rating)}<span class="opacity-30">
                {'★'.repeat(5 - rating)}
            </span>
        </span>
        <span class="sr-only">{rating} out of 5 stars</span>
    </span>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="testimonials-collage"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>

    <div
        class="mt-12 grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]"
    >
        <ul class="flex flex-col gap-5">
            {#each items as item, i (item.name)}
                {const bubble = $derived(i === items.length - 1)}
                <li>
                    <figure
                        class={cn(
                            'relative flex flex-col gap-4 rounded-2xl border p-5 text-sm',
                            bubble
                                ? 'border-foreground bg-foreground text-background after:absolute after:top-full after:left-6 after:size-4 after:bg-inherit after:[clip-path:polygon(0_0,100%_0,0_100%)]'
                                : 'bg-card text-card-foreground',
                        )}
                    >
                        <blockquote class="text-pretty">
                            <p>
                                {#each mentions(item.quote) as part, p (p)}{#if part.mention}<span
                                            class={bubble
                                                ? 'font-semibold'
                                                : 'font-medium text-primary'}
                                        >
                                            {part.text}
                                        </span>{:else}{part.text}{/if}{/each}
                            </p>
                        </blockquote>
                        <figcaption class="flex items-center gap-3">
                            {@render person(item, 'size-8 text-xs')}
                            <span class="flex min-w-0 flex-1 flex-col">
                                <span class="font-medium">{item.name}</span>
                                {#if item.role}
                                    <span
                                        class={cn(
                                            'text-xs',
                                            bubble
                                                ? 'text-background/70'
                                                : 'text-muted-foreground',
                                        )}
                                    >
                                        {item.role}
                                    </span>
                                {/if}
                            </span>
                            {#if item.rating}
                                {@render stars(item.rating)}
                            {/if}
                        </figcaption>
                    </figure>
                </li>
            {/each}
        </ul>

        {#if featured}
            <figure
                class="flex flex-col gap-8 rounded-3xl border bg-card p-8 text-card-foreground shadow-xl sm:p-10"
            >
                {#if featured.company}
                    <p
                        class="flex items-center gap-2 font-heading text-lg font-semibold tracking-tight text-muted-foreground"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            class="size-6 fill-current"
                        >
                            <path d="M12 2 22 12 12 22 2 12Z" />
                        </svg>
                        {featured.company}
                    </p>
                {/if}
                <blockquote
                    class="font-heading text-2xl/snug font-medium text-pretty sm:text-3xl/snug"
                >
                    <p>“{featured.quote}”</p>
                </blockquote>
                <figcaption class="mt-auto flex items-center gap-4">
                    {@render person(featured, 'size-12 text-sm')}
                    <span class="flex flex-col">
                        <span class="font-medium">{featured.name}</span>
                        {#if featured.role}
                            <span class="text-sm text-muted-foreground">
                                {featured.role}{#if featured.company}, {featured.company}{/if}
                            </span>
                        {/if}
                    </span>
                </figcaption>
            </figure>
        {/if}
    </div>
</section>
