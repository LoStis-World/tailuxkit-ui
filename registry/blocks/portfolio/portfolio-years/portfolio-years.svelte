<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioYearsProject = {
        title: string;
        client: string;
        discipline: string;
        href: string;
    };

    export type PortfolioYearsYear = {
        year: string;
        projects: PortfolioYearsProject[];
    };

    export type PortfolioYearsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        years?: PortfolioYearsYear[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Archive',
        title = 'Ten years of work, newest first',
        years = [
            {
                year: '2026',
                projects: [
                    {
                        title: 'A label system for 300 teas',
                        client: 'Halden Tea',
                        discipline: 'Packaging',
                        href: '#',
                    },
                    {
                        title: 'New shop and booking site',
                        client: 'Ostra Bikes',
                        discipline: 'Digital',
                        href: '#',
                    },
                ],
            },
            {
                year: '2025',
                projects: [
                    {
                        title: 'Identity for a ceramics studio',
                        client: 'Kettle & Clay',
                        discipline: 'Identity',
                        href: '#',
                    },
                    {
                        title: 'Wayfinding for a city library',
                        client: 'Marlow Library',
                        discipline: 'Spaces',
                        href: '#',
                    },
                    {
                        title: 'Seasonal menus',
                        client: 'Pinecast Kitchen',
                        discipline: 'Print',
                        href: '#',
                    },
                ],
            },
            {
                year: '2024',
                projects: [
                    {
                        title: 'Rebrand after forty years',
                        client: 'Fjell Outdoor',
                        discipline: 'Identity',
                        href: '#',
                    },
                ],
            },
        ],
        class: className,
        ...restProps
    }: PortfolioYearsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-years"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    {#each years as group (group.year)}
        <div
            data-tlxk="portfolio-years-year"
            class="grid gap-4 border-t py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-8"
        >
            <Heading
                as="h3"
                class="mb-0 self-start font-heading text-5xl font-semibold tracking-tight text-muted-foreground tabular-nums md:sticky md:top-24"
            >
                {group.year}
            </Heading>
            <ul role="list" class="flex flex-col">
                {#each group.projects as project (project.href + project.title)}
                    <li
                        class="group relative grid gap-1 border-b py-4 first:pt-0 last:border-b-0 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6"
                    >
                        <div>
                            <p class="text-sm text-muted-foreground">
                                {project.client}
                            </p>
                            <Heading
                                as="h4"
                                class="mt-1 mb-0 text-xl font-semibold tracking-tight"
                            >
                                <a
                                    href={project.href}
                                    class="outline-none after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4"
                                >
                                    {project.title}
                                </a>
                            </Heading>
                        </div>
                        <span
                            class="w-fit rounded-full border px-3 py-0.5 text-sm text-muted-foreground"
                        >
                            {project.discipline}
                        </span>
                    </li>
                {/each}
            </ul>
        </div>
    {/each}
</section>
