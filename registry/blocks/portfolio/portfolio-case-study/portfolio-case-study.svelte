<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioCaseStudyImage = {
        src: string;
        alt: string;
        caption?: string;
    };

    export type PortfolioCaseStudyFact = {
        label: string;
        value: string;
    };

    export type PortfolioCaseStudyProps<
        T extends PortfolioCaseStudyImage = PortfolioCaseStudyImage,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        facts?: PortfolioCaseStudyFact[];
        images?: T[];
        media?: Snippet<[image: T, index: number]>;
    };
</script>

<script
    lang="ts"
    generics="T extends PortfolioCaseStudyImage = PortfolioCaseStudyImage"
>
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Case study',
        title = 'Harbour Coffee',
        description = 'A new identity and packaging for a roaster that sells from a boat in the old harbour.',
        facts = [
            { label: 'Client', value: 'Harbour Coffee' },
            { label: 'Year', value: '2026' },
            { label: 'Scope', value: 'Identity, packaging' },
        ],
        images = [],
        media,
        class: className,
        ...restProps
    }: PortfolioCaseStudyProps<T> = $props();

    const placeholders = [
        { caption: 'The boat at the pier', ratio: 'aspect-16/9' },
        { caption: 'Bags for the three house blends', ratio: 'aspect-4/3' },
        { caption: 'Stamp for the cups', ratio: 'aspect-4/5' },
        { caption: 'Menu board', ratio: 'aspect-3/4' },
        { caption: 'Delivery bike', ratio: 'aspect-3/2' },
    ];

    const offsets = [
        'md:mt-20 md:w-7/12',
        'md:-mt-40 md:ml-auto md:w-4/12',
        'md:mt-20 md:ml-[16%] md:w-5/12',
        'md:-mt-32 md:mr-[4%] md:ml-auto md:w-4/12',
    ];

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
        'bg-foreground/19',
    ];
</script>

{#snippet picture(index: number, className?: string)}
    {const image = $derived(images[index])}
    {const placeholder = $derived(placeholders[index % placeholders.length])}
    {const caption = $derived(image ? image.caption : placeholder.caption)}
    <figure class={className}>
        {#if image && media}
            <div
                class="overflow-clip rounded-[calc(var(--radius)*1.5)] [&_img]:h-auto [&_img]:w-full [&_picture]:contents"
            >
                {@render media(image, index)}
            </div>
        {:else if image}
            <img
                src={image.src}
                alt={image.alt}
                loading={index === 0 ? undefined : 'lazy'}
                fetchpriority={index === 0 ? 'high' : undefined}
                class="h-auto w-full rounded-[calc(var(--radius)*1.5)]"
            />
        {:else}
            <div
                aria-hidden="true"
                class={cn(
                    'w-full rounded-[calc(var(--radius)*1.5)]',
                    tints[index % tints.length],
                    placeholder.ratio,
                )}
            ></div>
        {/if}
        {#if caption}
            <figcaption class="mt-3 text-sm text-muted-foreground">
                {caption}
            </figcaption>
        {/if}
    </figure>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="portfolio-case-study"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="grid gap-x-12 gap-y-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
    >
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading
                as="h2"
                class="mb-0 text-[clamp(2.5rem,1.6rem+4vw,5rem)]/[1.05] tracking-[-0.03em]"
            >
                {title}
            </Heading>
            {#if description}
                <p
                    class="mt-6 max-w-2xl text-lg text-pretty text-muted-foreground"
                >
                    {description}
                </p>
            {/if}
        </div>
        {#if facts.length}
            <dl
                class="grid content-end gap-x-6 gap-y-4 self-end border-t pt-6 max-md:grid-cols-2"
            >
                {#each facts as fact (fact.label)}
                    <div>
                        <dt class="text-sm text-muted-foreground">
                            {fact.label}
                        </dt>
                        <dd class="mt-1 font-medium">{fact.value}</dd>
                    </div>
                {/each}
            </dl>
        {/if}
    </div>

    {@render picture(0, 'mt-12 sm:mt-16')}

    <ul role="list" class="mt-4 flex flex-col gap-12 sm:mt-8 md:gap-0">
        {#each { length: Math.max((images.length || placeholders.length) - 1, 0) } as _, i (i)}
            <li class={cn('reveal-up', offsets[i % offsets.length])}>
                {@render picture(i + 1)}
            </li>
        {/each}
    </ul>
</section>
