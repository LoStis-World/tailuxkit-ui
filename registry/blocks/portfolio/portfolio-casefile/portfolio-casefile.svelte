<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { MeltEffect } from '@/components/melt-image';

    export type PortfolioCasefileDeliverable = {
        title: string;
        image?: PictureSource;
        alt?: string;
    };

    export type PortfolioCasefileProps<
        T extends PortfolioCasefileDeliverable = PortfolioCasefileDeliverable,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        label?: string;
        title?: string;
        description?: string;
        swatches?: string[];
        labels?: { deliverables: string; industry: string; year: string };
        deliverables?: T[];
        industry?: string;
        year?: string;
        cta?: { label: string; href: string } | null;
        effect?: MeltEffect;
        media?: Snippet<[item: T, index: number]>;
    };

    const SHOW = [
        'group-has-[[value=d0]:checked]/casefile:visible group-has-[[value=d0]:checked]/casefile:opacity-100',
        'group-has-[[value=d1]:checked]/casefile:visible group-has-[[value=d1]:checked]/casefile:opacity-100',
        'group-has-[[value=d2]:checked]/casefile:visible group-has-[[value=d2]:checked]/casefile:opacity-100',
        'group-has-[[value=d3]:checked]/casefile:visible group-has-[[value=d3]:checked]/casefile:opacity-100',
        'group-has-[[value=d4]:checked]/casefile:visible group-has-[[value=d4]:checked]/casefile:opacity-100',
        'group-has-[[value=d5]:checked]/casefile:visible group-has-[[value=d5]:checked]/casefile:opacity-100',
        'group-has-[[value=d6]:checked]/casefile:visible group-has-[[value=d6]:checked]/casefile:opacity-100',
        'group-has-[[value=d7]:checked]/casefile:visible group-has-[[value=d7]:checked]/casefile:opacity-100',
    ];
</script>

<script
    lang="ts"
    generics="T extends PortfolioCasefileDeliverable = PortfolioCasefileDeliverable"
>
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { MeltImage } from '@/components/melt-image';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        label = 'Case study',
        title = 'Ostra, a bakery that outgrew its paper bags',
        description = 'Three shops, one oven and a name nobody could spell. We kept the warmth of the old shop sign and built a system that works on a bag, a van and a phone screen.',
        swatches = ['#e8d5b5', '#c2410c', '#1c1917', '#f5f5f4'],
        labels = {
            deliverables: 'Deliverables',
            industry: 'Industry',
            year: 'Year',
        },
        deliverables = [
            { title: 'Brand identity' },
            { title: 'Packaging' },
            { title: 'Online ordering' },
            { title: 'Shop signage' },
        ] as T[],
        industry = 'Food and drink',
        year = '2025',
        cta = { label: 'Read the case study', href: '#' },
        effect = 'melt',
        media: picture,
        class: className,
        ...restProps
    }: PortfolioCasefileProps<T> = $props();

    const uid = $props.id();
    const shown = $derived(deliverables.slice(0, SHOW.length));

    let active = $state(0);

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-casefile"
    {...restProps}
    class={cn(
        'group/casefile mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="flex items-center justify-between gap-6">
        <p class="text-sm font-medium text-primary">{label}</p>
        {#if swatches.length}
            <ul aria-hidden="true" class="flex gap-1.5">
                {#each swatches as color (color)}
                    <li
                        style:background={color}
                        class="size-6 rounded-full ring-1 ring-foreground/10 ring-inset"
                    ></li>
                {/each}
            </ul>
        {/if}
    </div>

    <div
        class="mt-4 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
    >
        <div>
            <Heading as="h2" class="mb-0">{title}</Heading>
            <p class="mt-4 max-w-2xl text-pretty text-muted-foreground">
                {description}
            </p>
            {#if cta}
                <a
                    href={cta.href}
                    class="group/cta mt-6 inline-flex min-h-11 items-center gap-2 rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {cta.label}
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        class="size-5"
                    >
                        <path
                            d="M5 12h14M13 6l6 6-6 6M-23 12h14M-15 6l6 6-6 6"
                            class="group-hover/cta:translate-x-7 motion-safe:transition-[translate] motion-safe:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                        />
                    </svg>
                </a>
            {/if}
        </div>
        <dl class="divide-y self-end border-y">
            {#each [{ name: labels.industry, value: industry }, { name: labels.year, value: year }].filter(({ value }) => value) as fact (fact.name)}
                <div class="flex justify-between gap-6 py-4">
                    <dt class="text-muted-foreground">{fact.name}</dt>
                    <dd class="text-right font-medium">{fact.value}</dd>
                </div>
            {/each}
        </dl>
    </div>

    <MeltImage
        items={shown}
        {active}
        {effect}
        layerClass={(i) => SHOW[i]}
        class="mt-12 aspect-4/3 rounded-[calc(var(--radius)*2.5)] sm:mt-16 sm:aspect-16/9"
    >
        {#snippet media(item, i)}
            {#if picture}
                {@render picture(item, i)}
            {:else if item.image}
                <Picture
                    box={1.27}
                    sizes={(zoom) =>
                        `(min-width: 80rem) ${zoom * 69}rem, (min-width: 40rem) ${zoom * 96}vw, ${zoom * 120}vw`}
                    src={item.image}
                    alt={item.alt ?? ''}
                    loading="lazy"
                />
            {:else}
                <div
                    aria-hidden="true"
                    class={cn('size-full', tints[i % tints.length])}
                ></div>
            {/if}
        {/snippet}
    </MeltImage>

    <fieldset class="mt-6 min-w-0">
        <legend class="sr-only">{labels.deliverables}</legend>
        <div
            class="grid [anchor-scope:--portfolio-casefile] sm:auto-cols-fr sm:grid-flow-col relative isolate before:pointer-events-none before:absolute before:top-[anchor(--portfolio-casefile_top,0px)] before:left-[anchor(--portfolio-casefile_left,0px)] before:z-1 before:hidden before:h-0.5 before:w-[anchor-size(--portfolio-casefile_width,0px)] before:bg-primary supports-[anchor-scope:--a]:has-checked:before:block motion-safe:before:transition-[top,left] motion-safe:before:duration-[calc(700ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
        >
            {#each shown as item, i (i)}
                <label
                    class="cursor-pointer border-t py-4 pr-4 font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground has-checked:text-foreground has-checked:[anchor-name:--portfolio-casefile] has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring not-supports-[anchor-scope:--a]:has-checked:border-t-primary"
                >
                    <input
                        type="radio"
                        name="{uid}-deliverable"
                        value="d{i}"
                        checked={i === 0}
                        onchange={() => (active = i)}
                        class="sr-only"
                    />
                    {item.title}
                </label>
            {/each}
        </div>
    </fieldset>
</section>
