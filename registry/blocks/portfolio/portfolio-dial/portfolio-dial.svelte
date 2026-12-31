<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { MeltEffect } from '@/components/melt-image';

    export type PortfolioDialItem = {
        title: string;
        description?: string;
        category?: string;
        href?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type PortfolioDialProps<
        T extends PortfolioDialItem = PortfolioDialItem,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        legend?: string;
        items?: T[];
        action?: string;
        effect?: MeltEffect;
        media?: Snippet<[item: T, index: number]>;
    };

    const ACTIVE =
        'has-[[value=p1]:checked]:[--active:1] has-[[value=p2]:checked]:[--active:2] has-[[value=p3]:checked]:[--active:3] has-[[value=p4]:checked]:[--active:4] has-[[value=p5]:checked]:[--active:5] has-[[value=p6]:checked]:[--active:6] has-[[value=p7]:checked]:[--active:7]';

    const SHOW = [
        'group-has-[[value=p0]:checked]/dial:visible group-has-[[value=p0]:checked]/dial:opacity-100',
        'group-has-[[value=p1]:checked]/dial:visible group-has-[[value=p1]:checked]/dial:opacity-100',
        'group-has-[[value=p2]:checked]/dial:visible group-has-[[value=p2]:checked]/dial:opacity-100',
        'group-has-[[value=p3]:checked]/dial:visible group-has-[[value=p3]:checked]/dial:opacity-100',
        'group-has-[[value=p4]:checked]/dial:visible group-has-[[value=p4]:checked]/dial:opacity-100',
        'group-has-[[value=p5]:checked]/dial:visible group-has-[[value=p5]:checked]/dial:opacity-100',
        'group-has-[[value=p6]:checked]/dial:visible group-has-[[value=p6]:checked]/dial:opacity-100',
        'group-has-[[value=p7]:checked]/dial:visible group-has-[[value=p7]:checked]/dial:opacity-100',
    ];
</script>

<script lang="ts" generics="T extends PortfolioDialItem = PortfolioDialItem">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { MeltImage } from '@/components/melt-image';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Workshop archive',
        title = 'Turn the dial, pick a chair',
        legend = 'Choose a project',
        items = [
            {
                title: 'Reading chair',
                category: 'Oak and wool, 2026',
                description:
                    'A low seat with wide arms, made to hold a book and a cup.',
                href: '#reading',
            },
            {
                title: 'Stacking stool',
                category: 'Birch, 2025',
                description:
                    'Twelve of them fit in a cupboard. Built for a village hall.',
                href: '#stool',
            },
            {
                title: 'Porch bench',
                category: 'Larch, 2025',
                description:
                    'Left untreated, so it turns silver in its second winter.',
                href: '#bench',
            },
            {
                title: 'Desk chair no. 2',
                category: 'Ash and cord, 2024',
                description:
                    'The seat is woven by hand and can be woven again in twenty years.',
                href: '#desk',
            },
            {
                title: 'Rocking chair',
                category: 'Cherry, 2023',
                description:
                    'Two long rails, so it rocks slowly and never tips.',
                href: '#rocking',
            },
            {
                title: 'Milking stool',
                category: 'Beech, 2022',
                description: 'Three legs, because barn floors are never level.',
                href: '#milking',
            },
        ] as T[],
        action = 'View project',
        effect = 'melt',
        media: picture,
        class: className,
        ...restProps
    }: PortfolioDialProps<T> = $props();

    const uid = $props.id();
    const shown = $derived(items.slice(0, SHOW.length));

    let active = $state(0);

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
        'bg-foreground/19',
    ];
    const turn =
        'motion-safe:transition-[rotate] motion-safe:duration-[calc(1000ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]';
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-dial"
    style:--n={shown.length}
    {...restProps}
    class={cn(
        'group/dial mx-auto grid max-w-6xl gap-12 px-4 py-20 [--active:0] sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16',
        ACTIVE,
        className,
    )}
>
    <div class="contents lg:flex lg:flex-col lg:justify-between lg:gap-10">
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">
                    {eyebrow}
                </p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>
        <div class="grid max-lg:order-last lg:border-t lg:pt-8">
            {#each shown as item, i (i)}
                <div
                    data-tlxk="portfolio-dial-panel"
                    class={cn(
                        'invisible col-start-1 row-start-1 opacity-0 motion-safe:transition-[opacity,visibility] motion-safe:duration-300',
                        SHOW[i],
                    )}
                >
                    {#if item.category}
                        <p class="mb-2 text-muted-foreground">
                            {item.category}
                        </p>
                    {/if}
                    <Heading as="h3" class="mb-0">
                        {item.title}
                    </Heading>
                    {#if item.description}
                        <p
                            class="mt-3 max-w-md text-pretty text-muted-foreground"
                        >
                            {item.description}
                        </p>
                    {/if}
                    {#if item.href && action}
                        <Button
                            size="lg"
                            href={item.href}
                            class="mt-6 bg-foreground text-background hover:bg-foreground/85"
                        >
                            {action}<span class="sr-only">: {item.title}</span>
                        </Button>
                    {/if}
                </div>
            {/each}
        </div>
    </div>

    <fieldset
        data-tlxk="portfolio-dial-ring"
        class="relative isolate aspect-square w-full min-w-0 overflow-clip rounded-[calc(var(--radius)*2.5)] bg-background"
    >
        <legend class="sr-only">{legend}</legend>
        <MeltImage
            items={shown}
            {active}
            {effect}
            layerClass={(i) => SHOW[i]}
            class="absolute inset-0"
        >
            {#snippet media(item, i)}
                {#if picture}
                    {@render picture(item, i)}
                {:else if item.image}
                    <Picture
                        box={0.7}
                        sizes={(zoom) =>
                            `(min-width: 80rem) ${zoom * 39}rem, (min-width: 64rem) ${zoom * 54}vw, ${zoom * 94}vw`}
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
        <div
            aria-hidden="true"
            class="pointer-events-none absolute inset-0 z-2 bg-black/45 mask-[radial-gradient(circle_closest-side,transparent_68%,black_68.3%)]"
        ></div>
        <div
            aria-hidden="true"
            class={cn(
                'pointer-events-none absolute inset-[9%] z-2 rotate-[calc(var(--active)*-360deg/var(--n))] rounded-full bg-[repeating-conic-gradient(from_-0.25deg,white_0deg_0.5deg,transparent_0.5deg_4deg)] mask-[radial-gradient(closest-side,transparent_88%,black_88.4%_92%,transparent_92.4%)] opacity-70',
                turn,
            )}
        ></div>
        <div
            aria-hidden="true"
            class="absolute top-1/2 left-0 z-2 h-1 w-[16%] -translate-y-1/2 bg-(--dial,var(--primary))"
        ></div>
        <div
            class={cn(
                'pointer-events-none absolute inset-[5%] z-3 rotate-[calc(var(--active)*-360deg/var(--n))]',
                turn,
            )}
        >
            {#each shown as item, i (i)}
                <div
                    style:--i={i}
                    class="absolute inset-0 rotate-[calc(var(--i)*360deg/var(--n)-90deg)]"
                >
                    <label
                        class={cn(
                            'pointer-events-auto absolute top-0 left-1/2 -ml-5.5 grid size-11 rotate-[calc(90deg-(var(--i)-var(--active))*360deg/var(--n))] cursor-pointer place-items-center rounded-full bg-white font-heading font-medium text-black tabular-nums transition-colors duration-300 hover:bg-white/85 has-checked:bg-(--dial,var(--primary)) has-checked:text-(--dial-foreground,var(--primary-foreground)) has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50',
                            turn,
                        )}
                    >
                        <input
                            type="radio"
                            name="{uid}-project"
                            value="p{i}"
                            checked={i === 0}
                            onchange={() => (active = i)}
                            class="sr-only"
                        />
                        <span aria-hidden="true">{i + 1}</span>
                        <span class="sr-only">{item.title}</span>
                    </label>
                </div>
            {/each}
        </div>
    </fieldset>
</section>
