<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioIndexProject = {
        client: string;
        project: string;
        discipline: string;
        year: string;
        href: string;
    };

    export type PortfolioIndexProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        columns?: {
            client: string;
            project: string;
            discipline: string;
            year: string;
        };
        projects?: PortfolioIndexProject[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Index of projects',
        columns = {
            client: 'Client',
            project: 'Project',
            discipline: 'Discipline',
            year: 'Year',
        },
        projects = [
            {
                client: 'Halden Tea',
                project: 'A label system for 300 teas',
                discipline: 'Packaging',
                year: '2026',
                href: '#',
            },
            {
                client: 'Ostra Bikes',
                project: 'Shop and booking site',
                discipline: 'Digital',
                year: '2026',
                href: '#',
            },
            {
                client: 'Kettle & Clay',
                project: 'Studio identity',
                discipline: 'Identity',
                year: '2025',
                href: '#',
            },
            {
                client: 'Marlow Library',
                project: 'Wayfinding',
                discipline: 'Spaces',
                year: '2025',
                href: '#',
            },
            {
                client: 'Pinecast Kitchen',
                project: 'Seasonal menus',
                discipline: 'Print',
                year: '2025',
                href: '#',
            },
            {
                client: 'Fjell Outdoor',
                project: 'Rebrand',
                discipline: 'Identity',
                year: '2024',
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: PortfolioIndexProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-index"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <Heading as="h2" class="mb-8 flex items-baseline gap-3">
        {title}
        <span class="text-sm font-normal text-muted-foreground tabular-nums">
            ({projects.length})
        </span>
    </Heading>
    <table class="w-full text-start">
        <thead>
            <tr
                class="border-b-2 border-foreground text-xs tracking-wide uppercase"
            >
                <th
                    scope="col"
                    class="py-3 pe-4 text-start font-medium max-md:hidden"
                >
                    {columns.client}
                </th>
                <th scope="col" class="py-3 pe-4 text-start font-medium">
                    {columns.project}
                </th>
                <th
                    scope="col"
                    class="py-3 pe-4 text-start font-medium max-md:hidden"
                >
                    {columns.discipline}
                </th>
                <th scope="col" class="py-3 text-end font-medium">
                    {columns.year}
                </th>
            </tr>
        </thead>
        <tbody>
            {#each projects as project (project.href + project.project)}
                <tr
                    data-tlxk="portfolio-index-row"
                    class="group relative border-b transition-colors hover:bg-muted/60 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring"
                >
                    <td class="py-4 pe-4 text-muted-foreground max-md:hidden">
                        {project.client}
                    </td>
                    <td class="py-4 pe-4 text-lg font-medium">
                        <span
                            class="block text-sm font-normal text-muted-foreground md:hidden"
                        >
                            {project.client}
                        </span>
                        <a
                            href={project.href}
                            class="outline-none after:absolute after:inset-0"
                        >
                            {project.project}
                        </a>
                    </td>
                    <td class="py-4 pe-4 text-muted-foreground max-md:hidden">
                        {project.discipline}
                    </td>
                    <td
                        class="py-4 text-end text-sm text-muted-foreground tabular-nums"
                    >
                        {project.year}
                    </td>
                </tr>
            {/each}
        </tbody>
    </table>
</section>
