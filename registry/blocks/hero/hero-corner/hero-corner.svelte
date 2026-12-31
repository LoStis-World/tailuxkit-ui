<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroCornerCard = {
        title: string;
        text?: string;
        link?: HeroLink;
    };

    export type HeroCornerStat = { value: string; label: string };

    export type HeroCornerProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink | null;
        card?: HeroCornerCard | null;
        stats?: HeroCornerStat[];
        actions?: Snippet;
        media?: Snippet;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Guesthouse on the coast',
        title = 'Slow mornings by the sea',
        description = 'Six rooms in a fisherman’s house, breakfast until eleven and a path down to the water.',
        primary = { label: 'Check dates', href: '#' },
        card = {
            title: 'Open all year',
            text: 'Winter rates from November to March, with the fireplace lit every evening.',
            link: { label: 'See winter rates', href: '#' },
        },
        stats = [],
        actions,
        media,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroCornerProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-corner"
    {...restProps}
    class={cn(
        'relative isolate flex min-h-[min(54rem,92svh)] flex-col justify-end overflow-clip',
        className,
    )}
>
    <div
        class="absolute inset-0 -z-10 after:absolute after:inset-0 after:bg-linear-to-t after:from-black/85 after:via-black/50 after:via-55% after:to-black/5 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
    >
        {#if media}
            {@render media()}
        {:else}
            <div aria-hidden="true" class="size-full bg-[oklch(0.3_0_0)]"></div>
        {/if}
    </div>

    <div
        class="mx-auto grid w-full max-w-7xl items-end gap-10 px-4 pt-40 pb-10 sm:px-6 sm:pb-14 lg:grid-cols-[1fr_20rem]"
    >
        <div class="text-white">
            {#if eyebrow}
                <p class="mb-5 text-sm font-medium text-white/80">{eyebrow}</p>
            {/if}
            <Heading
                display
                as="h1"
                class="mb-0 max-w-4xl font-semibold text-balance text-white"
            >
                {title}
            </Heading>
            {#if description}
                <p class="mt-6 max-w-xl text-pretty text-white/85">
                    {description}
                </p>
            {/if}
            {#if actions || primary}
                <div class="mt-8 flex flex-wrap gap-3">
                    {#if actions}
                        {@render actions()}
                    {:else if primary}
                        <ActionButton
                            size="lg"
                            href={primary.href}
                            {effect}
                            class="[--action-fill-text:black] [--action-fill:white]"
                        >
                            {primary.label}
                        </ActionButton>
                    {/if}
                </div>
            {/if}
        </div>

        {#if card}
            <aside
                aria-label={card.title}
                class="rounded-[calc(var(--radius)*2)] bg-background p-6 text-foreground shadow-lg"
            >
                <p class="font-semibold tracking-tight">{card.title}</p>
                {#if card.text}
                    <p class="mt-1 text-pretty text-muted-foreground">
                        {card.text}
                    </p>
                {/if}
                {#if card.link}
                    <a
                        href={card.link.href}
                        class="group/link mt-4 inline-flex items-center gap-2 rounded-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 font-medium underline-offset-4 hover:underline"
                    >
                        {card.link.label}
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1 motion-reduce:transition-none"
                        >
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </a>
                {/if}
            </aside>
        {/if}
    </div>

    {#if stats.length}
        <dl
            data-tlxk="hero-corner-stats"
            class="grid w-full grid-cols-2 bg-primary text-primary-foreground md:grid-flow-col md:auto-cols-fr md:grid-cols-none"
        >
            {#each stats as stat (stat.label)}
                <div
                    class="flex flex-col-reverse gap-1 border-primary-foreground/20 px-4 py-5 even:border-s nth-[n+3]:border-t sm:px-6 md:not-first:border-s md:nth-[n+3]:border-t-0 sm:py-7"
                >
                    <dt class="opacity-85">
                        {stat.label}
                    </dt>
                    <dd
                        class="font-heading text-2xl font-semibold tracking-tight sm:text-4xl"
                    >
                        {stat.value}
                    </dd>
                </div>
            {/each}
        </dl>
    {/if}
</section>
