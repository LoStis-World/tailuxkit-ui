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
    class={cn(
        'relative isolate mx-auto max-w-6xl px-4 py-20 [anchor-scope:--portfolio-index] sm:px-6 sm:py-28',
        'before:pointer-events-none before:absolute before:top-[anchor(--portfolio-index_top,0px)] before:left-[calc(anchor(--portfolio-index_left,0px)-1rem)] before:-z-1 before:hidden before:h-[anchor-size(--portfolio-index_height,0px)] before:w-[calc(anchor-size(--portfolio-index_width,0px)+2rem)] before:rounded-[calc(var(--radius)*1.5)] before:bg-muted before:opacity-0 before:[transition:opacity_400ms,top_0s_9999s,left_0s_9999s,width_0s_9999s,height_0s_9999s] supports-[anchor-scope:--a]:before:block',
        'has-[tbody_tr:hover]:before:opacity-100 has-[tbody_tr:hover]:before:transition-[opacity,top,height] has-[tbody_tr:hover]:before:delay-0 has-[tbody_tr:hover]:before:duration-[calc(500ms*var(--motion-tempo,1))] has-[tbody_tr:hover]:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-reduce:before:transition-none',
        className,
    )}
>
    <Heading as="h2" class="mb-10 flex items-baseline gap-3 sm:mb-14">
        {title}
        <span class="text-base font-normal text-muted-foreground tabular-nums">
            ({projects.length})
        </span>
    </Heading>
    <table class="w-full text-start">
        <thead>
            <tr class="border-b text-muted-foreground">
                <th
                    scope="col"
                    class="py-3 pe-4 text-start font-normal max-md:hidden"
                >
                    {columns.client}
                </th>
                <th scope="col" class="py-3 pe-4 text-start font-normal">
                    {columns.project}
                </th>
                <th
                    scope="col"
                    class="py-3 pe-4 text-start font-normal max-md:hidden"
                >
                    {columns.discipline}
                </th>
                <th scope="col" class="py-3 text-end font-normal">
                    {columns.year}
                </th>
            </tr>
        </thead>
        <tbody>
            {#each projects as project (project.href + project.project)}
                <tr
                    data-tlxk="portfolio-index-row"
                    class="relative border-b hover:[anchor-name:--portfolio-index] has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring not-supports-[anchor-scope:--a]:hover:bg-muted"
                >
                    <td class="py-5 pe-4 text-muted-foreground max-md:hidden">
                        {project.client}
                    </td>
                    <td class="py-5 pe-4 font-medium">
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
                    <td class="py-5 pe-4 text-muted-foreground max-md:hidden">
                        {project.discipline}
                    </td>
                    <td
                        class="py-5 text-end text-muted-foreground tabular-nums"
                    >
                        {project.year}
                    </td>
                </tr>
            {/each}
        </tbody>
    </table>
</section>
