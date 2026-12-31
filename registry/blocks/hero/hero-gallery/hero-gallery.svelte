<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };
    export type GalleryCard = {
        name: string;
        caption?: string;
        image?: PictureSource;
    };

    export type HeroGalleryProps<T extends GalleryCard = GalleryCard> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            badge?: string;
            title?: string;
            description?: string;
            primary?: HeroLink;
            effect?: ActionButtonEffect;
            cards?: T[];
            media?: Snippet<[item: T, index: number]>;
            duration?: string;
            pauseLabel?: string;
        };
</script>

<script lang="ts" generics="T extends GalleryCard = GalleryCard">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';
    import { Marquee } from '@/components/marquee';

    const defaultCards: GalleryCard[] = [
        { name: 'Ana Ribeiro', caption: 'Illustrator' },
        { name: 'Jonah Weiss', caption: 'Type designer' },
        { name: 'Mei Lin', caption: 'Product designer' },
        { name: 'Sami Haddad', caption: 'Motion designer' },
        { name: 'Freya Olsen', caption: 'Photographer' },
        { name: 'Kwame Asante', caption: 'Brand designer' },
        { name: 'Lucía Torres', caption: '3D artist' },
        { name: 'Elias Berg', caption: 'Web designer' },
    ];

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
        'bg-foreground/19',
    ];

    let {
        ref = $bindable(null),
        badge = 'Over 40,000 creatives',
        title = 'Find the designer your project needs',
        description = 'Browse portfolios, read what past clients say and send a brief in minutes.',
        primary = { label: 'Get started', href: '#' },
        cards = defaultCards as T[],
        duration = '80s',
        pauseLabel = 'Pause motion',
        media,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroGalleryProps<T> = $props();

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
    data-tlxk="hero-gallery"
    {...restProps}
    class={cn('group/gallery overflow-x-clip pt-20 pb-16 sm:pt-28', className)}
>
    <div
        class="mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6"
    >
        {#if badge}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {badge}
            </p>
        {/if}
        <Heading display as="h1" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <ActionButton size="lg" href={primary.href} {effect} class="mt-10">
            {primary.label}
        </ActionButton>
    </div>

    <div class="mt-16">
        <Marquee
            {duration}
            gap="1.25rem"
            pauseOnHover
            class="motion-reduce:overflow-x-auto group-has-[[data-gallery-pause]:checked]/gallery:*:paused"
        >
            {#each cards as card, i (card.name)}
                <figure
                    data-low={i % 2 === 1 || undefined}
                    class="w-52 shrink-0 data-low:mt-14 sm:w-72"
                >
                    <div
                        class="aspect-3/4 overflow-clip rounded-[calc(var(--radius)*3)] bg-muted"
                    >
                        {#if media}
                            <div
                                class="size-full [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                            >
                                {@render media(card, i)}
                            </div>
                        {:else if card.image}
                            <Picture
                                src={card.image}
                                box={3 / 4}
                                sizes={(zoom) =>
                                    `(min-width: 40rem) ${zoom * 18}rem, ${zoom * 13}rem`}
                                alt=""
                                class="size-full object-cover"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class={cn(
                                    'grid size-full place-items-center font-heading text-6xl font-semibold tracking-tight text-foreground/70',
                                    tints[i % tints.length],
                                )}
                            >
                                {initials(card.name)}
                            </div>
                        {/if}
                    </div>
                    <figcaption class="mt-4 text-left">
                        <span class="block font-medium">{card.name}</span>
                        {#if card.caption}
                            <span class="block text-muted-foreground">
                                {card.caption}
                            </span>
                        {/if}
                    </figcaption>
                </figure>
            {/each}
        </Marquee>

        <label
            class="mx-auto mt-6 grid size-11 cursor-pointer place-items-center rounded-full border text-muted-foreground transition-colors hover:text-foreground has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 motion-reduce:hidden"
        >
            <input type="checkbox" class="sr-only" data-gallery-pause />
            <span class="sr-only">{pauseLabel}</span>
            <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                class="size-3 fill-current group-has-[[data-gallery-pause]:checked]/gallery:hidden"
            >
                <rect x="3.5" y="3" width="3" height="10" rx="0.75" />
                <rect x="9.5" y="3" width="3" height="10" rx="0.75" />
            </svg>
            <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                class="hidden size-3 fill-current group-has-[[data-gallery-pause]:checked]/gallery:block"
            >
                <path
                    d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z"
                />
            </svg>
        </label>
    </div>
</section>
