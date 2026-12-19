<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioFoldersProject = {
        title: string;
        description: string;
        year: string;
        href: string;
    };

    export type PortfolioFoldersProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        projects?: PortfolioFoldersProject[];
        link?: { label: string; href: string };
        sheet?: Snippet<[PortfolioFoldersProject, number]>;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Selected work',
        title = 'Real products for real clients',
        description = 'Every folder opens a full case study with the brief, the process and the numbers after launch.',
        projects = [
            {
                title: 'Harbour Coffee',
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

    const shades = ['bg-neutral-400', 'bg-neutral-500', 'bg-neutral-300'];
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-folders"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-24 sm:px-6', className)}
>
    <div class="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading
                as="h2"
                class="mb-0 text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
            >
                {title}
            </Heading>
        </div>
        <div class="flex flex-col items-start gap-4">
            {#if description}
                <p class="text-lg text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
            {#if link}
                <a
                    href={link.href}
                    class="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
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
                        class="size-4"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </a>
            {/if}
        </div>
    </div>

    <ul class="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {#each projects as project (project.href + project.title)}
            <li
                data-tlxk="portfolio-folders-item"
                class="group/folder relative isolate pt-6"
            >
                <div
                    aria-hidden="true"
                    class="absolute inset-x-0 top-20 bottom-0 -z-10 rounded-3xl rounded-tl-none bg-muted before:absolute before:bottom-full before:left-0 before:h-5 before:w-2/5 before:rounded-t-2xl before:bg-muted"
                ></div>

                <div
                    aria-hidden="true"
                    data-tlxk="portfolio-folders-sheets"
                    class="relative mx-auto -mb-10 aspect-4/3 w-1/2"
                >
                    {#each [-1, 1, 0] as offset, i (offset)}
                        <div
                            style:--offset={offset}
                            class="absolute inset-0 origin-bottom overflow-hidden rounded-xl shadow-md ring-1 ring-foreground/10 [rotate:calc(var(--offset)*6deg)] [translate:calc(var(--offset)*28%)_0] motion-safe:transition-[rotate,translate] motion-safe:duration-300 motion-safe:ease-out group-focus-within/folder:[rotate:calc(var(--offset)*10deg)] group-focus-within/folder:[translate:calc(var(--offset)*48%)_-1rem] group-hover/folder:[rotate:calc(var(--offset)*10deg)] group-hover/folder:[translate:calc(var(--offset)*48%)_-1rem]"
                        >
                            {#if sheet}
                                {@render sheet(project, i)}
                            {:else}
                                <div class={cn('size-full', shades[i])}></div>
                            {/if}
                        </div>
                    {/each}
                </div>

                <div
                    class="relative flex min-h-44 flex-col justify-between gap-6 rounded-3xl border bg-card p-6 shadow-sm"
                >
                    <div>
                        <Heading as="h3" class="mb-1 text-xl font-semibold">
                            <a
                                href={project.href}
                                class="rounded-sm outline-none after:absolute after:inset-0 after:rounded-3xl focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                            >
                                {project.title}
                            </a>
                        </Heading>
                        <p class="text-sm text-muted-foreground">
                            {project.description}
                        </p>
                    </div>
                    <div class="flex items-center justify-between">
                        <span
                            class="text-sm text-muted-foreground tabular-nums"
                        >
                            {project.year}
                        </span>
                        <span
                            aria-hidden="true"
                            class="grid size-10 place-items-center rounded-full bg-foreground text-background transition-transform group-hover/folder:-rotate-45"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="size-4"
                            >
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </span>
                    </div>
                </div>
            </li>
        {/each}
    </ul>
</section>
