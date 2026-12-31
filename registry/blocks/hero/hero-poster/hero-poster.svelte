<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroPosterProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        word?: string;
        title?: string;
        description?: string;
        primary?: HeroLink | null;
        image?: PictureSource;
        imageAlt?: string;
        imageSizes?: string;
        media?: Snippet;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        word = 'Nordlys',
        title = 'Winter nights under the northern lights',
        description = 'Small-group trips above the Arctic Circle, with guides who know where the sky clears first.',
        primary = { label: 'Plan your trip', href: '#' },
        image,
        imageAlt = '',
        imageSizes,
        media,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroPosterProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-poster"
    {...restProps}
    class={cn(
        'relative isolate overflow-clip px-6 py-14 sm:px-10 lg:py-20',
        className,
    )}
>
    {#if word}
        <p
            aria-hidden="true"
            class="pointer-events-none absolute inset-x-0 top-6 -z-1 text-center text-[clamp(4rem,19vw,22rem)]/[0.8] font-black tracking-[-0.06em] whitespace-nowrap text-primary uppercase select-none lg:top-10"
        >
            {word}
        </p>
    {/if}

    <div
        class="mx-auto grid max-w-[clamp(80rem,84vw,100rem)] grid-cols-[var(--tracks,none)] gap-10 pt-[clamp(2.5rem,10vw,10rem)] lg:grid-cols-[var(--tracks,minmax(0,1fr)_auto_minmax(0,1fr))]"
    >
        <div
            data-area="title"
            class="flex flex-col items-start gap-6 lg:order-1 lg:justify-end lg:pt-[calc(clamp(4rem,19vw,22rem)*0.8-clamp(2.5rem,10vw,10rem)-1.5rem)] lg:pb-4"
        >
            <Heading
                as="h1"
                class="mb-0 max-w-[14ch] font-semibold text-balance"
            >
                {title}
            </Heading>
            {#if primary}
                <ActionButton size="lg" href={primary.href} {effect}>
                    {primary.label}{#if effect === 'none'}<svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                            class="-me-[0.2rem] size-4"
                        >
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>{/if}
                </ActionButton>
            {/if}
        </div>

        <div
            data-area="picture"
            data-frame
            class="relative order-first mx-auto aspect-3/4 w-[min(24rem,80vw)] overflow-clip rounded-[calc(var(--radius)*3)] bg-muted shadow-2xl shadow-black/25 ring-8 ring-background transition-[translate,rotate] duration-1200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none starting:translate-y-40 starting:rotate-6 lg:order-2 lg:self-end [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover"
        >
            {#if media}
                {@render media()}
            {:else if image}
                <Picture
                    src={image}
                    box={3 / 4}
                    sizes={imageSizes ??
                        ((zoom) => `min(${zoom * 24}rem, ${zoom * 80}vw)`)}
                    alt={imageAlt}
                    class="size-full object-cover"
                />
            {:else}
                <div
                    aria-hidden="true"
                    class="size-full bg-foreground/16"
                ></div>
            {/if}
        </div>

        {#if description}
            <div
                data-area="description"
                class="flex flex-col lg:order-3 lg:items-end lg:justify-end lg:pt-[calc(clamp(4rem,19vw,22rem)*0.8-clamp(2.5rem,10vw,10rem)-1.5rem)] lg:pb-4"
            >
                <p class="max-w-xs text-pretty text-muted-foreground">
                    {description}
                </p>
            </div>
        {/if}
    </div>
</section>
