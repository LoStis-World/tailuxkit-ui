<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioDialItem = {
        title: string;
        description?: string;
        category?: string;
        href?: string;
        image?: string;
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
    import { Heading } from '@/components/heading';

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
        media,
        class: className,
        ...restProps
    }: PortfolioDialProps<T> = $props();

    const uid = $props.id();
    const shown = $derived(items.slice(0, SHOW.length));

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
        'bg-foreground/19',
    ];
    const turn =
        'motion-safe:transition-[rotate] motion-safe:duration-700 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))]';
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-dial"
    style:--n={shown.length}
    {...restProps}
    class={cn(
        'group/dial mx-auto grid max-w-6xl items-center gap-12 overflow-x-clip px-4 py-16 [--active:0] sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.15fr] lg:gap-20',
        ACTIVE,
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        <div class="mt-10 grid border-t pt-8">
            {#each shown as item, i (i)}
                <div
                    data-tlxk="portfolio-dial-panel"
                    class={cn(
                        'invisible opacity-0 [grid-area:1/1] motion-safe:transition-[opacity,visibility] motion-safe:duration-300',
                        SHOW[i],
                    )}
                >
                    {#if item.category}
                        <p class="mb-2 text-sm text-muted-foreground">
                            {item.category}
                        </p>
                    {/if}
                    <Heading
                        as="h3"
                        class="mb-0 text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)]/[1.1]"
                    >
                        {item.title}
                    </Heading>
                    {#if item.description}
                        <p
                            class="mt-3 max-w-md text-lg text-pretty text-muted-foreground"
                        >
                            {item.description}
                        </p>
                    {/if}
                    {#if item.href && action}
                        <a
                            href={item.href}
                            class="mt-6 inline-flex min-h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity outline-none hover:opacity-85 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {action}<span class="sr-only">: {item.title}</span>
                        </a>
                    {/if}
                </div>
            {/each}
        </div>
    </div>

    <fieldset
        data-tlxk="portfolio-dial-ring"
        class="relative mx-auto aspect-square w-full max-w-sm min-w-0 lg:max-w-none"
    >
        <legend class="sr-only">{legend}</legend>
        <div
            aria-hidden="true"
            class={cn(
                'absolute inset-[11%] [rotate:calc(var(--active)*-360deg/var(--n))] rounded-full bg-[repeating-conic-gradient(from_-0.3deg,var(--foreground)_0deg_0.6deg,transparent_0.6deg_5deg)] [mask-image:radial-gradient(closest-side,transparent_93%,black_93.5%)] opacity-40',
                turn,
            )}
        ></div>
        <div
            aria-hidden="true"
            class="absolute top-1/2 left-[14%] h-1 w-[8%] -translate-y-1/2 rounded-full bg-(--dial,var(--primary))"
        ></div>
        <div
            class="absolute inset-[24%] grid overflow-clip rounded-full bg-background"
        >
            {#each shown as item, i (i)}
                <div
                    class={cn(
                        'invisible opacity-0 [grid-area:1/1] motion-safe:transition-[opacity,visibility] motion-safe:duration-500 [&_img]:size-full [&_img]:object-cover [&_picture]:contents',
                        SHOW[i],
                    )}
                >
                    {#if media}
                        {@render media(item, i)}
                    {:else if item.image}
                        <img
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
                </div>
            {/each}
        </div>
        <div
            class={cn(
                'pointer-events-none absolute inset-0 [rotate:calc(var(--active)*-360deg/var(--n))]',
                turn,
            )}
        >
            {#each shown as item, i (i)}
                <div
                    style:--i={i}
                    class="absolute inset-0 [rotate:calc(var(--i)*360deg/var(--n)-90deg)]"
                >
                    <label
                        class={cn(
                            'pointer-events-auto absolute top-0 left-1/2 -ml-5.5 grid size-11 [rotate:calc(90deg-(var(--i)-var(--active))*360deg/var(--n))] cursor-pointer place-items-center rounded-full border bg-background font-heading text-sm font-medium text-muted-foreground tabular-nums hover:text-foreground has-checked:border-transparent has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50',
                            turn,
                        )}
                    >
                        <input
                            type="radio"
                            name="{uid}-project"
                            value="p{i}"
                            checked={i === 0}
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
