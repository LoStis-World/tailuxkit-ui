<script lang="ts" module>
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
        image?: string;
        alt?: string;
    };

    const PLACEHOLDER = `data:image/svg+xml,${encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200"><path fill="#d9d9d9" d="M0 0h1200v1200H0z"/><circle cx="880" cy="270" r="110" fill="#f6f6f6"/><path fill="#a8a8a8" d="M0 800 260 560l220 170 260-250 460 350v370H0z"/><path fill="#3c3c3c" d="M300 620 600 400l300 220v330H300z"/><path fill="#1f1f1f" d="m250 640 350-260 350 260-30 40-320-236-320 236z"/><path fill="#ececec" d="M390 690h130v130H390zM680 690h130v130H680z"/><path fill="#111" d="M555 760h90v190h-90z"/><path fill="#6f6f6f" d="M0 940c380-60 820-50 1200 10v250H0z"/><path fill="#2a2a2a" d="M1000 560h26v400h-26z"/><circle cx="1013" cy="540" r="120" fill="#4c4c4c"/></svg>',
    )}`;
</script>

<script lang="ts">
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { PlotterImage } from '@/components/plotter-image';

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
        class: className,
        ...restProps
    }: PortfolioSketchProps = $props();

    let track = $state<HTMLElement | null>(null);
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-sketch"
    {...restProps}
    class={className}
>
    <div bind:this={track} class="h-[260svh] motion-reduce:h-auto">
        <div
            class="sticky top-0 mx-auto grid h-svh max-w-7xl grid-rows-[minmax(0,1fr)_auto] gap-8 px-4 py-6 motion-reduce:static motion-reduce:h-auto sm:px-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:grid-rows-1 lg:items-center lg:gap-16 lg:py-10"
        >
            <PlotterImage
                src={image || PLACEHOLDER}
                {alt}
                {track}
                class="size-full min-h-0 rounded-2xl border motion-reduce:aspect-square motion-reduce:h-auto"
            />
            <div>
                {#if eyebrow}
                    <p class="mb-3 text-sm font-medium text-muted-foreground">
                        {eyebrow}
                    </p>
                {/if}
                <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
                {#if description}
                    <p
                        class="mt-4 text-pretty text-muted-foreground sm:text-lg"
                    >
                        {description}
                    </p>
                {/if}
                {#if facts.length}
                    <dl class="mt-6 divide-y border-y text-sm lg:mt-10">
                        {#each facts as fact (fact.label)}
                            <div class="flex justify-between gap-6 py-2.5">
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
                    <Button href={link.href} class="mt-6 lg:mt-8">
                        {link.label}
                    </Button>
                {/if}
            </div>
        </div>
    </div>
</section>
