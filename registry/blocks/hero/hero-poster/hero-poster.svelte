<script lang="ts" module>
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
        image?: string;
        imageAlt?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        word = 'Nordlys',
        title = 'Winter nights under the northern lights',
        description = 'Small-group trips above the Arctic Circle, with guides who know where the sky clears first.',
        primary = { label: 'Plan your trip', href: '#' },
        image,
        imageAlt = '',
        media,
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
        class="mx-auto grid max-w-7xl gap-10 pt-[clamp(2.5rem,10vw,10rem)] lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:items-end"
    >
        <div class="flex flex-col gap-6 lg:order-1 lg:pb-4">
            <Heading
                as="h1"
                class="mb-0 max-w-[14ch] text-[clamp(2rem,1.2rem+2.4vw,3.25rem)]/[1.05] font-semibold tracking-[-0.03em] text-balance"
            >
                {title}
            </Heading>
            {#if primary}
                <a
                    href={primary.href}
                    class="inline-flex h-12 items-center gap-2 self-start rounded-full bg-foreground px-6 text-sm font-medium text-background outline-none transition-opacity hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {primary.label}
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
                </a>
            {/if}
        </div>

        <div
            class="relative order-first mx-auto aspect-3/4 w-[min(24rem,80vw)] overflow-clip rounded-[1.5rem] bg-muted shadow-2xl shadow-black/25 ring-8 ring-background lg:order-2 [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover"
        >
            {#if media}
                {@render media()}
            {:else if image}
                <img
                    src={image}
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
            <p
                class="max-w-xs text-pretty text-muted-foreground sm:text-lg lg:order-3 lg:justify-self-end lg:pb-4"
            >
                {description}
            </p>
        {/if}
    </div>
</section>
