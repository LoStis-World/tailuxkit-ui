<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroGatherLink = { label: string; href: string };
    export type HeroGatherPicture = {
        image?: PictureSource;
        alt?: string;
        full?: PictureSource;
    };

    export type HeroGatherProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroGatherLink;
        secondary?: HeroGatherLink | null;
        image?: PictureSource;
        alt?: string;
        pictures?: HeroGatherPicture[];
        openLabel?: string;
        closeLabel?: string;
        actions?: Snippet;
        media?: Snippet;
        effect?: ActionButtonEffect;
    };

    const shades = [0.42, 0.36, 0.5, 0.4, 0.54, 0.34, 0.46, 0.38, 0.48];
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';
    import { Gather } from '@/components/gather';

    let {
        ref = $bindable(null),
        eyebrow = 'Field notes',
        title = 'A year of walking the coast',
        description = 'Twelve months, one pair of boots and every harbor between two lighthouses.',
        primary = { label: 'See the pictures', href: '#' },
        secondary = { label: 'Read the story', href: '#' },
        image,
        alt = '',
        pictures = [],
        openLabel = 'Open picture',
        closeLabel = 'Close',
        actions,
        media,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroGatherProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-gather"
    {...restProps}
    class={cn('relative', className)}
>
    <Gather
        items={shades}
        class="motion-reduce:[&_[data-tlxk=gather-item]:has([data-repeat])]:hidden"
    >
        {#snippet item(shade, index)}
            {const picture = $derived(pictures[index % pictures.length])}
            {#if picture?.image}
                <button
                    type="button"
                    popovertarget="{uid}-{index % pictures.length}"
                    data-repeat={index >= pictures.length ? '' : undefined}
                    aria-hidden={index >= pictures.length ? 'true' : undefined}
                    tabindex={index >= pictures.length ? -1 : undefined}
                    data-tlxk="hero-gather-picture"
                    class="group relative block size-full cursor-zoom-in rounded-(--radius) outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:inset-ring-[3px] focus-visible:after:inset-ring-ring"
                >
                    <span class="sr-only">
                        {openLabel}{picture.alt ? `: ${picture.alt}` : ''}
                    </span>
                    <Picture
                        src={picture.image}
                        box={3 / 5}
                        sizes={(zoom) =>
                            `(min-width: 48rem) ${zoom * 19}vw, ${zoom * 46}vw`}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        fetchpriority="low"
                        class="size-full object-cover transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:transition-none"
                    />
                </button>
                {#if index < pictures.length}
                    <div
                        id="{uid}-{index}"
                        popover
                        data-tlxk="hero-gather-popover"
                        class="m-auto w-fit max-w-[92vw] overflow-visible border-0 bg-transparent p-0 not-open:scale-96 not-open:opacity-0 backdrop:bg-black/85 not-open:backdrop:opacity-0 motion-safe:transition-[opacity,scale,overlay,display] motion-safe:transition-discrete motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-safe:open:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-[calc(150ms*var(--motion-tempo,1))] starting:open:scale-96 starting:open:opacity-0 starting:open:backdrop:opacity-0"
                    >
                        <Picture
                            src={picture.full ?? picture.image}
                            sizes={(_, ratio) => `min(92vw, ${ratio * 80}vh)`}
                            alt={picture.alt ?? ''}
                            loading="lazy"
                            class="max-h-[80vh] max-w-full rounded-(--radius)"
                        />
                        <button
                            type="button"
                            popovertarget="{uid}-{index}"
                            popovertargetaction="hide"
                            class="mx-auto mt-3 block rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 outline-none hover:bg-white/90 focus-visible:ring-[3px] focus-visible:ring-white/60"
                        >
                            {closeLabel}
                        </button>
                    </div>
                {/if}
            {:else}
                <div
                    aria-hidden="true"
                    data-repeat
                    style:--shade={shade}
                    class="size-full bg-[oklch(var(--shade)_0_0)]"
                ></div>
            {/if}
        {/snippet}

        <div
            data-tlxk="hero-gather-media"
            class="relative size-full bg-[oklch(0.3_0_0)] after:pointer-events-none after:absolute after:inset-0 after:bg-linear-to-t after:from-black/85 after:via-black/60 after:via-65% after:to-black/20 after:opacity-[calc(1-var(--gather))] [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover"
        >
            {#if media}
                {@render media()}
            {:else if image}
                <Picture
                    src={image}
                    {alt}
                    fetchpriority="high"
                    sizes={(_, ratio) => `max(100vw, ${ratio * 100}vh)`}
                />
            {/if}
        </div>

        {#snippet overlay()}
            <div
                data-tlxk="hero-gather-text"
                class="mx-auto w-full max-w-7xl px-6 pb-14 text-white sm:px-10 sm:pb-20"
            >
                {#if eyebrow}
                    <p class="mb-5 text-sm font-medium text-white/85">
                        {eyebrow}
                    </p>
                {/if}

                <Heading
                    display
                    as="h1"
                    class="mb-0 max-w-5xl text-balance text-white"
                >
                    {title}
                </Heading>

                {#if description}
                    <p class="mt-6 max-w-xl text-pretty text-white/85">
                        {description}
                    </p>
                {/if}

                <div class="mt-10 flex flex-wrap gap-3">
                    {#if actions}
                        {@render actions()}
                    {:else}
                        <ActionButton
                            size="lg"
                            href={primary.href}
                            {effect}
                            class="[--action-fill-text:black] [--action-fill:white]"
                        >
                            {primary.label}
                        </ActionButton>
                        {#if secondary}
                            <Button
                                size="lg"
                                href={secondary.href}
                                variant="secondary"
                            >
                                {secondary.label}
                            </Button>
                        {/if}
                    {/if}
                </div>
            </div>
        {/snippet}
    </Gather>
</section>
