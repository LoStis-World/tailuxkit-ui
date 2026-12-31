<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioFilterProject = {
        title: string;
        href: string;
        category: string;
        year?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type PortfolioFilterProps<
        T extends PortfolioFilterProject = PortfolioFilterProject,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        allLabel?: string;
        projects?: T[];
        media?: Snippet<[item: T, index: number]>;
        motion?: 'none' | 'view-transition' | 'flip';
    };
</script>

<script
    lang="ts"
    generics="T extends PortfolioFilterProject = PortfolioFilterProject"
>
    import { flip } from 'svelte/animate';
    import { cn } from '@/lib/utils.js';
    import { filterTransition } from '@/lib/filter-transition.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Work',
        title = 'Selected projects',
        description = 'Pick a discipline to see only the projects that belong to it.',
        allLabel = 'All',
        projects = [
            {
                title: 'Harbor Coffee',
                href: '#',
                category: 'Identity',
                year: '2026',
            },
            {
                title: 'Kettle & Co',
                href: '#',
                category: 'Packaging',
                year: '2026',
            },
            {
                title: 'Field Notes Archive',
                href: '#',
                category: 'Website',
                year: '2025',
            },
            {
                title: 'Alma Ceramics',
                href: '#',
                category: 'Identity',
                year: '2025',
            },
            {
                title: 'Northern Lines',
                href: '#',
                category: 'Website',
                year: '2025',
            },
            {
                title: 'Pressed Oils',
                href: '#',
                category: 'Packaging',
                year: '2024',
            },
            {
                title: 'Tidewater Rowing',
                href: '#',
                category: 'Identity',
                year: '2024',
            },
            {
                title: 'Open Kitchen',
                href: '#',
                category: 'Website',
                year: '2024',
            },
        ] as T[],
        media,
        motion = 'view-transition',
        class: className,
        ...restProps
    }: PortfolioFilterProps<T> = $props();

    const id = $props.id();

    let picked = $state('');
    let list: HTMLUListElement;

    const hide = [
        'group-not-data-flip/filter:group-has-[[data-pick=c0]:checked]/filter:hidden',
        'group-not-data-flip/filter:group-has-[[data-pick=c1]:checked]/filter:hidden',
        'group-not-data-flip/filter:group-has-[[data-pick=c2]:checked]/filter:hidden',
        'group-not-data-flip/filter:group-has-[[data-pick=c3]:checked]/filter:hidden',
        'group-not-data-flip/filter:group-has-[[data-pick=c4]:checked]/filter:hidden',
        'group-not-data-flip/filter:group-has-[[data-pick=c5]:checked]/filter:hidden',
        'group-not-data-flip/filter:group-has-[[data-pick=c6]:checked]/filter:hidden',
        'group-not-data-flip/filter:group-has-[[data-pick=c7]:checked]/filter:hidden',
    ];

    const categories = $derived(
        [...new Set(projects.map((project) => project.category))].slice(
            0,
            hide.length,
        ),
    );

    function reducedMotion() {
        return matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function flipReady(node: HTMLElement) {
        if (motion !== 'flip') {
            return;
        }

        node.dataset.flip = '';

        return () => {
            delete node.dataset.flip;
        };
    }

    function viewTransition(node: HTMLElement) {
        if (motion === 'view-transition') {
            return filterTransition(node, list);
        }
    }
</script>

<section
    bind:this={ref}
    {@attach flipReady}
    {@attach viewTransition}
    data-tlxk="portfolio-filter"
    {...restProps}
    class={cn(
        'group/filter mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div
        class="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10"
    >
        <fieldset class="lg:sticky lg:top-24 lg:self-start">
            <legend class="sr-only">Filter projects</legend>
            <div
                class="relative isolate flex flex-wrap gap-1 [anchor-scope:--portfolio-filter] before:pointer-events-none before:absolute before:top-[anchor(--portfolio-filter_top,0px)] before:left-[anchor(--portfolio-filter_left,0px)] before:-z-1 before:hidden before:h-[anchor-size(--portfolio-filter_height,0px)] before:w-[anchor-size(--portfolio-filter_width,0px)] before:rounded-[calc(var(--radius)*1.5)] before:bg-muted supports-[anchor-scope:--a]:has-checked:before:block motion-safe:before:transition-[top,left,width] motion-safe:before:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] lg:-ml-4 lg:flex-col"
            >
                {#each [allLabel, ...categories] as option, k (option)}
                    <label
                        class="flex cursor-pointer items-baseline justify-between gap-3 rounded-[calc(var(--radius)*1.5)] px-4 py-2.5 font-medium text-muted-foreground transition-colors duration-300 hover:text-foreground has-checked:text-foreground has-checked:[anchor-name:--portfolio-filter] has-focus-visible:outline-2 has-focus-visible:outline-ring not-supports-[anchor-scope:--a]:has-checked:bg-muted"
                    >
                        <input
                            type="radio"
                            name="{id}-filter"
                            value={k === 0 ? '' : option}
                            bind:group={picked}
                            data-pick={k === 0 ? 'all' : `c${k - 1}`}
                            class="sr-only"
                        />
                        {option}
                        <span
                            class="text-sm font-normal text-muted-foreground tabular-nums"
                        >
                            {k === 0
                                ? projects.length
                                : projects.filter(
                                      (project) => project.category === option,
                                  ).length}
                        </span>
                    </label>
                {/each}
            </div>
        </fieldset>

        <ul
            bind:this={list}
            role="list"
            class="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3"
        >
            {#each motion === 'flip' && picked ? projects.filter((project) => project.category === picked) : projects as item, i (item.href + item.title)}
                <li
                    animate:flip={{
                        duration: () => (reducedMotion() ? 0 : 600),
                        easing: (t) => 1 - Math.pow(1 - t, 4),
                    }}
                    class={cn(
                        'group relative transition-[opacity,translate] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] starting:translate-y-4 starting:opacity-0 motion-reduce:transition-none',
                        categories.map((category, k) =>
                            category === item.category ? '' : hide[k],
                        ),
                    )}
                >
                    <div
                        class="aspect-4/3 overflow-clip sm:aspect-4/5 rounded-[calc(var(--radius)*2.5)] bg-muted group-hover:*:scale-[1.04] group-has-focus-visible:*:scale-[1.04] motion-safe:*:transition-[scale] motion-safe:*:duration-[calc(900ms*var(--motion-tempo,1))] motion-safe:*:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                    >
                        {#if media}
                            <div class="size-full">
                                {@render media(item, i)}
                            </div>
                        {:else if item.image}
                            <Picture
                                box={4 / 5}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 17}rem, (min-width: 64rem) ${zoom * 35}vw, (min-width: 48rem) ${zoom * 46}vw, 104vw`}
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                                class="size-full object-cover"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class="size-full bg-foreground/10"
                            ></div>
                        {/if}
                    </div>
                    <div class="mt-4">
                        <Heading as="h3" class="mb-0 text-lg font-semibold">
                            <a
                                href={item.href}
                                class="static outline-none after:absolute after:inset-0 after:rounded-[calc(var(--radius)*2.5)] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
                            >
                                {item.title}
                            </a>
                        </Heading>
                        <p class="text-muted-foreground">
                            {[item.category, item.year]
                                .filter(Boolean)
                                .join(', ')}
                        </p>
                    </div>
                </li>
            {/each}
        </ul>
    </div>
</section>
