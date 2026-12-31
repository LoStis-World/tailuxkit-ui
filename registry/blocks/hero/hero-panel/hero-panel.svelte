<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroPanelStat = { value: string; label: string };

    export type HeroPanelSlide = {
        title: string;
        text?: string;
        tag?: string;
    };

    export type HeroPanelProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        accent?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        stats?: HeroPanelStat[];
        slides?: HeroPanelSlide[];
        link?: HeroLink | null;
        label?: string;
        actions?: Snippet;
        media?: Snippet<[slide: HeroPanelSlide, index: number]>;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import * as Carousel from '@/components/carousel';

    let {
        ref = $bindable(null),
        eyebrow = 'Notes for busy teams',
        title = 'Write it down once.',
        accent = 'Find it in seconds.',
        description = 'YourProject keeps meeting notes, drafts and to-dos in one place and finds any of them while you type.',
        primary = { label: 'Start writing', href: '#' },
        secondary = { label: 'Take the tour', href: '#' },
        stats = [
            { value: 'Free', label: 'For up to three people' },
            { value: '40 ms', label: 'Average search' },
            { value: '12k', label: 'Teams writing daily' },
        ],
        slides = [
            {
                tag: 'Meeting notes',
                title: 'Monday stand-up',
                text: 'Action items turn into to-dos on their own.',
            },
            {
                tag: 'Drafts',
                title: 'Launch announcement',
                text: 'Three people edit at once and nobody overwrites anyone.',
            },
            {
                tag: 'Search',
                title: 'Every note about the pricing call',
                text: 'Ranked by how often it comes up.',
            },
        ],
        link = { label: 'See templates', href: '#' },
        label = 'Examples',
        actions,
        media,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroPanelProps = $props();

    const control =
        'grid size-12 place-items-center rounded-full bg-white text-neutral-950 transition-colors outline-none hover:bg-white/85 focus-visible:ring-[3px] focus-visible:ring-white/60 disabled:opacity-50';
</script>

<section
    bind:this={ref}
    data-tlxk="hero-panel"
    {...restProps}
    class={cn(
        'grid grid-cols-[minmax(0,1fr)] gap-3 p-3 lg:min-h-[min(48rem,92svh)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]',
        className,
    )}
>
    <div
        data-tlxk="hero-panel-copy"
        class="flex flex-col justify-between gap-12 rounded-[calc(var(--radius)*3)] bg-foreground p-6 text-background sm:p-10"
    >
        <div class="flex flex-col items-start">
            {#if eyebrow}
                <p class="mb-5 text-sm font-medium text-background/70">
                    {eyebrow}
                </p>
            {/if}

            <Heading display as="h1" class="mb-0 text-background">
                {title}
                {#if accent}
                    <span class="block text-background/60">{accent}</span>
                {/if}
            </Heading>

            {#if description}
                <p class="mt-6 max-w-md text-pretty text-background/75">
                    {description}
                </p>
            {/if}

            <div class="mt-8 flex flex-wrap gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    <ActionButton
                        size="lg"
                        href={primary.href}
                        {effect}
                        class="[--action-fill-text:var(--foreground)] [--action-fill:var(--background)]"
                    >
                        {primary.label}
                    </ActionButton>
                    {#if secondary}
                        <Button
                            size="lg"
                            href={secondary.href}
                            variant="outline"
                            class="border-background/30 bg-transparent text-background hover:bg-background/10 hover:text-background dark:bg-transparent dark:hover:bg-background/10"
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        </div>

        {#if stats.length}
            <dl
                class="grid grid-cols-[repeat(auto-fit,minmax(7.5rem,1fr))] gap-2"
            >
                {#each stats as stat, i (stat.label)}
                    <div
                        class={cn(
                            'flex flex-col-reverse justify-end gap-1 rounded-[calc(var(--radius)*1.25)] p-4',
                            i === 0
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-background/10',
                        )}
                    >
                        <dt class="text-sm opacity-85">{stat.label}</dt>
                        <dd
                            class="font-heading text-2xl font-semibold tracking-tight"
                        >
                            {stat.value}
                        </dd>
                    </div>
                {/each}
            </dl>
        {/if}
    </div>

    <Carousel.Root
        {label}
        loop
        gap="0"
        class="min-h-[28rem] overflow-clip rounded-[calc(var(--radius)*3)] bg-neutral-700 text-white"
    >
        <Carousel.Content class="h-full focus-visible:ring-offset-0">
            {#each slides as slide, i (slide.title)}
                <Carousel.Item class="relative basis-full">
                    <figure
                        class="relative flex h-full min-h-[28rem] items-end"
                    >
                        <div
                            style:background-color="oklch({32 + (i % 3) * 6}% 0
                            0)"
                            class="absolute inset-0 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {#if media}
                                {@render media(slide, i)}
                            {/if}
                        </div>
                        {#if slide.tag}
                            <p
                                class="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-sm font-medium text-neutral-950"
                            >
                                {slide.tag}
                            </p>
                        {/if}
                        <figcaption
                            class="relative w-full bg-linear-to-t from-black/70 to-transparent p-6 pe-32 pt-24 sm:p-8 sm:pe-36"
                        >
                            <p
                                class="text-2xl font-semibold tracking-tight text-balance"
                            >
                                {slide.title}
                            </p>
                            {#if slide.text}
                                <p class="mt-1 max-w-sm text-white/85">
                                    {slide.text}
                                </p>
                            {/if}
                        </figcaption>
                    </figure>
                </Carousel.Item>
            {/each}
        </Carousel.Content>

        {#if link}
            <a
                href={link.href}
                data-tlxk="hero-panel-link"
                class="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-action px-5 py-2.5 text-sm font-medium text-action-foreground outline-none hover:bg-[color-mix(in_oklab,var(--action),black_12%)] focus-visible:ring-[3px] focus-visible:ring-white/60"
            >
                {link.label}
                <span aria-hidden="true">→</span>
            </a>
        {/if}

        {#if slides.length > 1}
            <div
                class="absolute right-4 bottom-4 flex gap-2 sm:right-6 sm:bottom-6"
            >
                <Carousel.Previous>
                    {#snippet child({ props })}
                        <button {...props} class={control}>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="size-4"
                            >
                                <path d="m15 18-6-6 6-6" />
                            </svg>
                        </button>
                    {/snippet}
                </Carousel.Previous>
                <Carousel.Next>
                    {#snippet child({ props })}
                        <button {...props} class={control}>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                                class="size-4"
                            >
                                <path d="m9 18 6-6-6-6" />
                            </svg>
                        </button>
                    {/snippet}
                </Carousel.Next>
            </div>
        {/if}
    </Carousel.Root>
</section>
