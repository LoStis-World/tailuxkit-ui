<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioCaseStudyImage = {
        src: PictureSource;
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
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Case study',
        title = 'Harbor Coffee',
        description = 'A new identity and packaging for a roaster that sells from a boat in the old harbor.',
        facts = [
            { label: 'Client', value: 'Harbor Coffee' },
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
</script>

{#snippet picture(index: number, className?: string)}
    {const image = $derived(images[index])}
    {const slot = $derived(placeholders[index % placeholders.length])}
    {const caption = $derived(image ? image.caption : slot.caption)}
    <figure class={className}>
        <div
            class={cn(
                'overflow-clip rounded-[calc(var(--radius)*2.5)] bg-foreground/10 [&_img]:size-full [&_img]:object-cover [&_picture]:contents',
                slot.ratio,
            )}
        >
            {#if image && media}
                {@render media(image, index)}
            {:else if image}
                <Picture
                    box={3 / 4}
                    sizes={(zoom) =>
                        `(min-width: 80rem) 69rem, (min-width: 40rem) 96vw, ${zoom * 96}vw`}
                    src={image.src}
                    alt={image.alt}
                    loading={index === 0 ? undefined : 'lazy'}
                    fetchpriority={index === 0 ? 'high' : undefined}
                />
            {/if}
        </div>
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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        class="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
    >
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            {#if description}
                <p class="mt-4 max-w-2xl text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>
        {#if facts.length}
            <dl class="divide-y self-end border-y">
                {#each facts as fact (fact.label)}
                    <div class="flex justify-between gap-6 py-4">
                        <dt class="text-muted-foreground">
                            {fact.label}
                        </dt>
                        <dd class="text-right font-medium">{fact.value}</dd>
                    </div>
                {/each}
            </dl>
        {/if}
    </div>

    {@render picture(0, 'mt-12 sm:mt-16')}

    <ul role="list" class="mt-12 flex flex-col gap-12 md:mt-0 md:gap-0">
        {#each { length: Math.max((images.length || placeholders.length) - 1, 0) } as _, i (i)}
            <li class={cn('reveal-wipe-up', offsets[i % offsets.length])}>
                {@render picture(i + 1)}
            </li>
        {/each}
    </ul>
</section>
