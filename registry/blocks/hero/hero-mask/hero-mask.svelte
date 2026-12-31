<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroMaskProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        actions?: Snippet;
        image?: PictureSource;
        alt?: string;
        media?: Snippet;
        edge?: 'soft' | 'hard';
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Guided walks in the high valleys',
        title = 'Walk from hut to hut',
        description = 'Five days on foot with a warm bed every night. We book the huts and carry your bags.',
        primary = { label: 'See the routes', href: '#' },
        secondary = { label: 'What to pack', href: '#' },
        actions,
        image,
        alt = '',
        media,
        edge = 'soft',
        effect = 'none',
        class: className,
        ...restProps
    }: HeroMaskProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-mask"
    data-edge={edge}
    {...restProps}
    class={cn(
        'group/mask relative [--stage:max(100svh,48rem)] [--view-progress-range:contain_0%_contain_100%] lg:motion-safe:supports-[animation-timeline:view()]:view-progress lg:motion-safe:supports-[animation-timeline:view()]:h-[calc(var(--stage)+80svh)]',
        className,
    )}
>
    <div
        class="relative z-10 px-4 pt-20 pb-10 sm:px-6 lg:absolute lg:inset-x-0 lg:top-0 lg:px-12 lg:pt-24 lg:pb-0"
    >
        <div class="flex flex-col items-start lg:max-w-[46%]">
            {#if eyebrow}
                <p class="mb-5 text-sm font-medium text-muted-foreground">
                    {eyebrow}
                </p>
            {/if}

            <Heading display as="h1" class="mb-0 max-w-[12ch] text-balance">
                {title}
            </Heading>

            {#if description}
                <p class="mt-5 max-w-md text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}

            <div class="mt-9 flex flex-wrap gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    <ActionButton size="lg" href={primary.href} {effect}>
                        {primary.label}
                    </ActionButton>
                    {#if secondary}
                        <Button
                            size="lg"
                            href={secondary.href}
                            variant="outline"
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        </div>
    </div>

    <div
        data-tlxk="hero-mask-picture"
        class="image-mask-panels *:[--view-progress:0] aspect-[4/5] w-full [--mask-duration:0s] group-data-[edge=hard]/mask:[--mask-fade:0%] max-lg:[--mask-gap:0.5rem] max-lg:[--view-progress-range:entry_70%_contain_60%] sm:max-lg:aspect-[4/3] max-lg:motion-safe:supports-[animation-timeline:view()]:view-progress max-lg:motion-safe:supports-[animation-timeline:view()]:[--mask-open:var(--view-progress)] lg:sticky lg:top-0 lg:aspect-auto lg:h-(--stage) lg:[--mask-length:34%] lg:[--mask-y-1:100%] lg:[--mask-y-2:94%] lg:[--mask-y-3:22%] lg:[--mask-y-4:66%] lg:motion-safe:supports-[animation-timeline:view()]:[--mask-open:min(1,calc(var(--view-progress)*1.2))] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
    >
        {#if media}
            {@render media()}
        {:else if image}
            <Picture
                src={image}
                {alt}
                fetchpriority="high"
                box={4 / 5}
                sizes={(zoom, ratio) =>
                    `(min-width: 64rem) max(100vw, ${ratio * 100}vh), ${zoom * 100}vw`}
            />
        {:else}
            <div
                aria-hidden="true"
                class="size-full bg-[color-mix(in_oklab,var(--foreground)_19%,transparent)]"
            ></div>
        {/if}
    </div>
</section>
