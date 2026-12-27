<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioFilterProject = {
        title: string;
        href: string;
        category: string;
        year?: string;
        image?: string;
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
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Work',
        title = 'Selected projects',
        description = 'Pick a discipline to see only the projects that belong to it.',
        allLabel = 'All',
        projects = [
            {
                title: 'Harbour Coffee',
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
        motion = 'none',
        class: className,
        ...restProps
    }: PortfolioFilterProps<T> = $props();

    const id = $props.id();

    let picked = $state('');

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

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
        'bg-foreground/19',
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
        if (
            motion !== 'view-transition' ||
            typeof document.startViewTransition !== 'function'
        ) {
            return;
        }

        let current = node.querySelector<HTMLInputElement>('input:checked');
        let active: ViewTransition | undefined;

        return on(node, 'change', (event) => {
            const next = event.target;

            if (!(next instanceof HTMLInputElement) || next.type !== 'radio') {
                return;
            }

            const previous = current;
            current = next;

            if (!previous || previous === next || reducedMotion()) {
                return;
            }

            const tiles = [...node.querySelectorAll<HTMLElement>('ul > li')];

            previous.checked = true;
            tiles.forEach((tile, i) => {
                tile.style.viewTransitionName = `tile-${id}-${i}`;
            });

            const transition = document.startViewTransition(() => {
                next.checked = true;
            });

            active = transition;
            transition.ready
                .then(() => {
                    document.getAnimations().forEach((animation) => {
                        const target = animation.effect as KeyframeEffect;

                        if (target.pseudoElement?.includes(`tile-${id}-`)) {
                            target.updateTiming({
                                duration: 500,
                                easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
                            });
                        }
                    });
                })
                .catch(() => {});
            transition.finished.finally(() => {
                if (active === transition) {
                    tiles.forEach((tile) => {
                        tile.style.viewTransitionName = '';
                    });
                }
            });
        });
    }
</script>

<section
    bind:this={ref}
    {@attach flipReady}
    {@attach viewTransition}
    data-tlxk="portfolio-filter"
    {...restProps}
    class={cn(
        'group/filter mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24',
        className,
    )}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div class="mt-12 grid gap-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
        <fieldset class="lg:sticky lg:top-24 lg:self-start">
            <legend class="sr-only">Filter projects</legend>
            <div class="flex flex-wrap gap-x-6 gap-y-2 lg:flex-col">
                {#each [allLabel, ...categories] as option, k (option)}
                    <label
                        class="flex cursor-pointer items-baseline gap-2 py-1 text-base font-medium text-muted-foreground transition-colors hover:text-foreground has-checked:text-foreground has-focus-visible:rounded-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring"
                    >
                        <input
                            type="radio"
                            name="{id}-filter"
                            value={k === 0 ? '' : option}
                            bind:group={picked}
                            data-pick={k === 0 ? 'all' : `c${k - 1}`}
                            class="peer sr-only"
                        />
                        <span
                            aria-hidden="true"
                            class="size-2 self-center rounded-[2px] bg-foreground/20 transition-colors peer-checked:bg-primary"
                        ></span>
                        {option}
                        <span
                            class="text-xs text-muted-foreground tabular-nums"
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
            role="list"
            class="grid gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-3"
        >
            {#each motion === 'flip' && picked ? projects.filter((project) => project.category === picked) : projects as item, i (item.href + item.title)}
                <li
                    animate:flip={{
                        duration: () => (reducedMotion() ? 0 : 500),
                        easing: (t) => 1 - Math.pow(1 - t, 4),
                    }}
                    class={cn(
                        'group relative transition-[opacity,translate] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] starting:translate-y-4 starting:opacity-0 motion-reduce:transition-none',
                        categories.map((category, k) =>
                            category === item.category ? '' : hide[k],
                        ),
                    )}
                >
                    <div
                        class="aspect-4/3 overflow-clip sm:aspect-4/5 rounded-[calc(var(--radius)*1.5)] bg-muted *:transition-transform *:duration-700 *:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] group-hover:*:scale-[1.03] motion-reduce:*:transition-none [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                    >
                        {#if media}
                            <div class="size-full">
                                {@render media(item, i)}
                            </div>
                        {:else if item.image}
                            <img
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                                class="size-full object-cover"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class={cn(
                                    'size-full',
                                    tints[
                                        categories.indexOf(item.category) %
                                            tints.length
                                    ],
                                )}
                            ></div>
                        {/if}
                    </div>
                    <div
                        class="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                    >
                        <Heading as="h3" class="mb-0 text-lg font-semibold">
                            <a
                                href={item.href}
                                class="static outline-none after:absolute after:inset-0 after:rounded-[calc(var(--radius)*1.5)] focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
                            >
                                {item.title}
                            </a>
                        </Heading>
                        <p class="text-sm text-muted-foreground">
                            {[item.category, item.year]
                                .filter(Boolean)
                                .join(' · ')}
                        </p>
                    </div>
                </li>
            {/each}
        </ul>
    </div>
</section>
