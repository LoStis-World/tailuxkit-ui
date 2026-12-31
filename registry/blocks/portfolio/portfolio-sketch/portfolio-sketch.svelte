<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioSketchFact = { label: string; value: string };

    export type PortfolioSketchProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        facts?: PortfolioSketchFact[];
        link?: { label: string; href: string } | null;
        image?: PictureSource;
        alt?: string;
        before?: PictureSource;
        beforeAlt?: string;
        edge?: 'straight' | 'wave';
        labels?: { slider: string; before: string; after: string };
    };
</script>

<script lang="ts">
    import { Button } from '@/components/ui/button';
    import { cn } from '@/lib/utils.js';
    import { CompareSlider } from '@/components/compare-slider';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Project, 2026',
        title = 'From the first line to the last tile',
        description = 'A small house on a steep plot. We drew it by hand, argued about the roof and moved in with the builders for a winter.',
        facts = [
            { label: 'Place', value: 'Voss, Norway' },
            { label: 'Size', value: '84 m²' },
            { label: 'Our part', value: 'Design and site lead' },
        ],
        link = { label: 'Read the whole story', href: '#' },
        image,
        alt = '',
        before: beforeImage,
        beforeAlt = '',
        edge = 'wave',
        labels = {
            slider: 'Compare before and after',
            before: 'Before',
            after: 'After',
        },
        class: className,
        ...restProps
    }: PortfolioSketchProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-sketch"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-16',
        className,
    )}
>
    <CompareSlider
        {edge}
        label={labels.slider}
        beforeLabel={labels.before}
        afterLabel={labels.after}
        class="aspect-square rounded-[calc(var(--radius)*2.5)]"
    >
        {#snippet before()}
            {#if beforeImage || image}
                <Picture
                    box={1}
                    sizes={(zoom) =>
                        `(min-width: 80rem) ${zoom * 35.5}rem, (min-width: 64rem) ${zoom * 49}vw, ${zoom * 94}vw`}
                    src={beforeImage || image}
                    alt={beforeAlt}
                    loading="lazy"
                    class={beforeImage ? undefined : 'grayscale'}
                />
            {:else}
                <div aria-hidden="true" class="bg-foreground/20"></div>
            {/if}
        {/snippet}
        {#snippet after()}
            {#if image}
                <Picture
                    box={1}
                    sizes={(zoom) =>
                        `(min-width: 80rem) ${zoom * 35.5}rem, (min-width: 64rem) ${zoom * 49}vw, ${zoom * 94}vw`}
                    src={image}
                    {alt}
                    loading="lazy"
                />
            {:else}
                <div aria-hidden="true" class="bg-foreground/5"></div>
            {/if}
        {/snippet}
    </CompareSlider>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">
                {eyebrow}
            </p>
        {/if}
        <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        {#if facts.length}
            <dl class="mt-8 divide-y border-y">
                {#each facts as fact (fact.label)}
                    <div class="flex justify-between gap-6 py-4">
                        <dt class="text-muted-foreground">
                            {fact.label}
                        </dt>
                        <dd class="text-right font-medium">
                            {fact.value}
                        </dd>
                    </div>
                {/each}
            </dl>
        {/if}
        {#if link}
            <Button size="lg" href={link.href} class="mt-8">
                {link.label}
            </Button>
        {/if}
    </div>
</section>
