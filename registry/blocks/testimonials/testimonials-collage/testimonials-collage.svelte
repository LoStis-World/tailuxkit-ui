<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CollageTestimonial = {
        quote: string;
        name: string;
        role?: string;
        avatar?: PictureSource;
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
    import { Picture } from '@/components/picture';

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
        eyebrow = 'From our customers',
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
        <Picture
            sizes="5rem"
            src={item.avatar}
            alt=""
            class={cn('shrink-0 rounded-full object-cover', size)}
        />
    {:else}
        <span
            aria-hidden="true"
            class={cn(
                'grid shrink-0 place-items-center rounded-full bg-current/10 font-medium',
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
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if eyebrow}
        <p class="mb-5 text-sm font-medium text-muted-foreground">
            {eyebrow}
        </p>
    {/if}<Heading display as="h2" class="mb-0 max-w-5xl text-balance">
        {title}
    </Heading>
    <div class="mt-12 sm:mt-16">
        {#if featured}
            <figure
                class="flex flex-col gap-10 rounded-[calc(var(--radius)*3)] bg-primary p-7 pb-28 text-primary-foreground sm:p-12 sm:pb-40"
            >
                <blockquote
                    class="font-heading text-[clamp(1.5rem,1.1rem+1.6vw,2.625rem)]/[1.18] font-medium tracking-tight text-pretty"
                >
                    <p>“{featured.quote}”</p>
                </blockquote>
                <figcaption class="flex flex-wrap items-center gap-4">
                    {@render person(featured, 'size-14 text-base')}
                    <span>
                        <span class="block font-medium">{featured.name}</span>
                        {#if featured.role}<span
                                class="block text-primary-foreground/85"
                            >
                                {featured.role}{#if featured.company}, {featured.company}{/if}
                            </span>{/if}
                    </span>
                </figcaption>
            </figure>
        {/if}
        <ul
            role="list"
            class={cn(
                'view-track relative grid items-start gap-4 sm:px-10 md:grid-cols-3',
                featured && '-mt-16 px-4 sm:-mt-24',
            )}
        >
            {#each items as item, i (item.name)}
                {const bubble = $derived(i === items.length - 1)}
                <li
                    style:--drift={[9, 14, 6][i % 3]}
                    style:--tilt="{[-2.5, 1.5, -1][i % 3]}deg"
                    class="rotate-(--tilt) view-steps [--move-from:0_calc(var(--drift)*1rem)] [--move-to:0_0] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0] [--view-steps:view-move] [--view-to:0.38]"
                >
                    <figure
                        class={cn(
                            'relative flex flex-col gap-6 rounded-[calc(var(--radius)*2)] p-6 shadow-xl shadow-black/10',
                            bubble
                                ? 'bg-foreground text-background after:absolute after:top-[calc(100%-1px)] after:left-8 after:size-5 after:bg-inherit after:[clip-path:polygon(0_0,100%_0,0_100%)]'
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
                        <figcaption class="flex items-center gap-3 text-sm">
                            {@render person(item, 'size-10 text-xs')}
                            <span class="min-w-0 flex-1">
                                <span class="block font-medium">
                                    {item.name}
                                </span>
                                {#if item.role}<span
                                        class={bubble
                                            ? 'block text-background/70'
                                            : 'block text-muted-foreground'}
                                    >
                                        {item.role}
                                    </span>{/if}
                            </span>
                            {#if item.rating}{@render stars(item.rating)}{/if}
                        </figcaption>
                    </figure>
                </li>
            {/each}
        </ul>
    </div>
</section>
