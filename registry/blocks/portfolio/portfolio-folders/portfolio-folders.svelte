<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioFoldersProject = {
        title: string;
        description: string;
        year: string;
        href: string;
        images?: PictureSource[];
    };

    export type PortfolioFoldersProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        projects?: PortfolioFoldersProject[];
        link?: { label: string; href: string } | null;
        sheet?: Snippet<[PortfolioFoldersProject, number]>;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Selected work',
        title = 'Real products for real clients',
        description = 'Every folder opens a full case study with the brief, the process and the numbers after launch.',
        projects = [
            {
                title: 'Harbor Coffee',
                description: 'Online shop and loyalty app',
                year: '2026',
                href: '#',
            },
            {
                title: 'Northern Lines',
                description: 'Booking site for a ferry company',
                year: '2025',
                href: '#',
            },
            {
                title: 'Alma Ceramics',
                description: 'Brand and portfolio site',
                year: '2025',
                href: '#',
            },
        ],
        link = { label: 'View all projects', href: '#' },
        sheet,
        class: className,
        ...restProps
    }: PortfolioFoldersProps = $props();

    const shades = [
        'bg-[color-mix(in_oklab,var(--foreground)_28%,var(--background))]',
        'bg-[color-mix(in_oklab,var(--foreground)_35%,var(--background))]',
        'bg-[color-mix(in_oklab,var(--foreground)_21%,var(--background))]',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-folders"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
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
        {#if link}
            <a
                href={link.href}
                class="group/link inline-flex min-h-11 items-center gap-2 rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {link.label}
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
                        class="group-hover/link:translate-x-7 motion-safe:transition-[translate] motion-safe:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                    />
                </svg>
            </a>
        {/if}
    </div>

    <ul
        role="list"
        class="mt-12 grid gap-x-6 gap-y-12 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3"
    >
        {#each projects as project (project.href + project.title)}
            <li
                data-tlxk="portfolio-folders-item"
                class="group/folder relative isolate grid rounded-[calc(var(--radius)*2.5)] pt-6 outline-offset-4 perspective-[60rem] has-focus-visible:outline-2 has-focus-visible:outline-ring"
            >
                <div
                    aria-hidden="true"
                    class="absolute inset-x-0 top-32 bottom-0 -z-1 rounded-[calc(var(--radius)*2.5)] rounded-tl-none bg-[color-mix(in_oklab,var(--foreground)_13%,var(--background))] before:absolute before:bottom-full before:left-0 before:h-5 before:w-2/5 before:rounded-t-[calc(var(--radius)*1.75)] before:bg-inherit"
                ></div>
                <div
                    aria-hidden="true"
                    data-tlxk="portfolio-folders-sheets"
                    class="relative mx-auto -mb-16 aspect-square w-1/2"
                >
                    {#each [-1, 1, 0] as offset, i (offset)}
                        <div
                            style:--offset={offset}
                            class="absolute inset-0 origin-bottom translate-x-[calc(var(--offset)*24%)] rotate-[calc(var(--offset)*5deg)] overflow-clip rounded-[calc(var(--radius)*1.25)] ring-1 ring-foreground/10 group-hover/folder:translate-x-[calc(var(--offset)*36%)] group-hover/folder:-translate-y-5 group-hover/folder:rotate-[calc(var(--offset)*8deg)] group-has-focus-visible/folder:translate-x-[calc(var(--offset)*36%)] group-has-focus-visible/folder:-translate-y-5 group-has-focus-visible/folder:rotate-[calc(var(--offset)*8deg)] motion-safe:transition-[rotate,translate] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                        >
                            {#if sheet}
                                {@render sheet(project, i)}
                            {:else if project.images?.[i]}
                                <Picture
                                    box={1}
                                    sizes={(zoom) =>
                                        `(min-width: 64rem) ${zoom * 12}rem, (min-width: 40rem) ${zoom * 23}vw, ${zoom * 46}vw`}
                                    src={project.images[i]}
                                    alt=""
                                    loading="lazy"
                                    class="size-full object-cover"
                                />
                            {:else}
                                <div class={cn('size-full', shades[i])}></div>
                            {/if}
                        </div>
                    {/each}
                </div>
                <div
                    aria-hidden="true"
                    class="z-1 col-start-1 row-start-2 origin-bottom rounded-[calc(var(--radius)*2.5)] bg-[color-mix(in_oklab,var(--foreground)_6%,var(--background))] group-hover/folder:-rotate-x-14 group-has-focus-visible/folder:-rotate-x-14 motion-safe:transition-transform motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                ></div>
                <div
                    class="z-2 col-start-1 row-start-2 flex min-h-40 flex-col justify-end p-6"
                >
                    <div class="flex items-baseline justify-between gap-4">
                        <Heading as="h3" class="mb-0 text-lg">
                            <a
                                href={project.href}
                                class="outline-none after:absolute after:inset-0"
                            >
                                {project.title}
                            </a>
                        </Heading>
                        <span class="text-muted-foreground tabular-nums">
                            {project.year}
                        </span>
                    </div>
                    <p class="mt-1 text-muted-foreground">
                        {project.description}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</section>
