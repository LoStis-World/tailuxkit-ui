<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };
    export type GalleryCard = {
        name: string;
        caption?: string;
        image?: string;
    };

    export type HeroGalleryProps<T extends GalleryCard = GalleryCard> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            badge?: string;
            title?: string;
            description?: string;
            primary?: HeroLink;
            cards?: T[];
            media?: Snippet<[item: T, index: number]>;
            duration?: string;
            pauseLabel?: string;
        };
</script>

<script lang="ts" generics="T extends GalleryCard = GalleryCard">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Marquee } from '@/components/marquee';

    const defaultCards: GalleryCard[] = [
        { name: 'Ana Ribeiro', caption: 'Illustrator' },
        { name: 'Jonah Weiss', caption: 'Type designer' },
        { name: 'Mei Lin', caption: 'Product designer' },
        { name: 'Sami Haddad', caption: 'Motion designer' },
        { name: 'Freya Olsen', caption: 'Photographer' },
        { name: 'Kwame Asante', caption: 'Brand designer' },
        { name: 'Lucía Torres', caption: '3D artist' },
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
        duration = '50s',
        pauseLabel = 'Pause motion',
        media,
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
        class="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6"
    >
        {#if badge}
            <p
                class="mb-6 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
            >
                {badge}
            </p>
        {/if}
        <Heading as="h1" display class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <a
            href={primary.href}
            class="mt-8 inline-flex h-11 items-center rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity outline-none hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {primary.label}
        </a>
    </div>

    <div class="mt-16">
        <Marquee
            {duration}
            gap="1rem"
            pauseOnHover
            class="[mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] motion-reduce:overflow-x-auto group-has-[[data-gallery-pause]:checked]/gallery:*:paused"
        >
            {#each cards as card, i (card.name)}
                <figure
                    class="relative aspect-[3/4] w-44 shrink-0 overflow-clip rounded-2xl bg-muted sm:w-52"
                >
                    {#if media}
                        <div
                            class="size-full [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {@render media(card, i)}
                        </div>
                    {:else if card.image}
                        <img
                            src={card.image}
                            alt=""
                            class="size-full object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'grid size-full place-items-center font-heading text-4xl font-semibold text-foreground/70',
                                tints[i % tints.length],
                            )}
                        >
                            {initials(card.name)}
                        </div>
                    {/if}
                    <figcaption
                        class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent p-3 pt-10 text-left text-xs text-white"
                    >
                        <span class="block font-medium">{card.name}</span>
                        {#if card.caption}
                            <span class="block text-white/75">
                                {card.caption}
                            </span>
                        {/if}
                    </figcaption>
                </figure>
            {/each}
        </Marquee>

        <label
            class="mx-auto mt-6 grid size-8 cursor-pointer place-items-center rounded-full border text-muted-foreground transition-colors hover:text-foreground has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 motion-reduce:hidden"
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
