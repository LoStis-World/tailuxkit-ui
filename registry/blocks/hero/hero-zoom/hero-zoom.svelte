<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroZoomLink = { label: string; href: string };
    export type HeroZoomPicture = { image?: string };

    export type HeroZoomProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroZoomLink;
        secondary?: HeroZoomLink | null;
        image?: string;
        alt?: string;
        pictures?: HeroZoomPicture[];
        actions?: Snippet;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    const CENTER = 4;
    const tiles = [0.42, 0.26, 0.36, 0.3, 0.34, 0.46, 0.38, 0.28, 0.4];

    let {
        ref = $bindable(null),
        eyebrow = 'Selected work',
        title = 'Rooms that change with the light',
        description = 'We design homes, small hotels and shops, and we stay until the last lamp is hung.',
        primary = { label: 'See the projects', href: '#' },
        secondary = { label: 'Plan a visit', href: '#' },
        image,
        alt = '',
        pictures = [],
        actions,
        media,
        class: className,
        ...restProps
    }: HeroZoomProps = $props();

    function pictureAt(tile: number) {
        return pictures[(tile > CENTER ? tile - 1 : tile) % pictures.length]
            ?.image;
    }
</script>

<section
    bind:this={ref}
    data-tlxk="hero-zoom"
    {...restProps}
    class={cn(
        'relative isolate grid min-h-[max(34rem,min(100dvh,56rem))] items-end overflow-clip bg-[oklch(0.16_0_0)] text-white after:absolute after:inset-0 after:-z-10 after:bg-linear-to-t after:from-black/85 after:via-black/60 after:via-65% after:to-black/20',
        className,
    )}
>
    <div
        data-tlxk="hero-zoom-wall"
        class="absolute inset-0 -z-10 motion-safe:transition-[scale] motion-safe:delay-700 motion-safe:duration-[1.3s] motion-safe:ease-[var(--ease-swift,cubic-bezier(0.76,0,0.24,1))] motion-safe:starting:scale-[0.32]"
    >
        {#each tiles as shade, tile (tile)}
            <div
                aria-hidden={tile === CENTER ? undefined : 'true'}
                style:--column={(tile % 3) - 1}
                style:--row={Math.floor(tile / 3) - 1}
                style:--shade={shade}
                class={cn(
                    'absolute inset-0 bg-[oklch(var(--shade)_0_0)] [translate:calc(var(--column)*104%)_calc(var(--row)*106%)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover',
                    'motion-safe:transition-[translate] motion-safe:delay-[calc((var(--column)+1)*90ms)] motion-safe:duration-900 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-safe:starting:[translate:calc(var(--column)*104%)_calc(var(--row)*106%+240%)]',
                    tile !== CENTER && 'motion-reduce:hidden',
                )}
            >
                {#if tile !== CENTER}
                    {#if pictureAt(tile)}
                        <img
                            src={pictureAt(tile)}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            fetchpriority="low"
                        />
                    {/if}
                {:else if media}
                    {@render media()}
                {:else if image}
                    <img src={image} {alt} fetchpriority="high" />
                {/if}
            </div>
        {/each}
    </div>

    <div class="mx-auto w-full max-w-7xl px-6 pt-32 pb-14 sm:px-10 sm:pb-20">
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-white/85">{eyebrow}</p>
        {/if}

        <Heading as="h1" display class="mb-0 max-w-4xl text-white">
            {title}
        </Heading>

        {#if description}
            <p class="mt-6 max-w-xl text-lg text-pretty text-white/85">
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button href={primary.href} size="lg">{primary.label}</Button>
                {#if secondary}
                    <Button href={secondary.href} size="lg" variant="secondary">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>
</section>
