<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioWallProject = {
        title: string;
        client: string;
        href: string;
        image?: string;
        alt?: string;
    };

    export type PortfolioWallProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        link?: { label: string; href: string } | null;
        projects?: PortfolioWallProject[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Selected work',
        title = 'Things we made recently',
        link = { label: 'All projects', href: '#' },
        projects = [
            {
                title: 'A label system for 300 teas',
                client: 'Halden Tea',
                href: '#',
            },
            {
                title: 'Shop and booking site',
                client: 'Ostra Bikes',
                href: '#',
            },
            { title: 'Studio identity', client: 'Kettle & Clay', href: '#' },
            { title: 'Wayfinding', client: 'Marlow Library', href: '#' },
            { title: 'Seasonal menus', client: 'Pinecast Kitchen', href: '#' },
            { title: 'Rebrand', client: 'Fjell Outdoor', href: '#' },
        ],
        class: className,
        ...restProps
    }: PortfolioWallProps = $props();

    const spans = [
        'sm:col-span-2 sm:row-span-2',
        '',
        '',
        'sm:row-span-2',
        'sm:col-span-2',
        'sm:row-span-2',
    ];
    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-wall"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>
        {#if link}
            <a
                href={link.href}
                class="rounded-sm text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {link.label}
            </a>
        {/if}
    </div>
    <ul
        role="list"
        class="grid auto-rows-[14rem] gap-3 sm:grid-flow-dense sm:grid-cols-4 sm:auto-rows-[12rem]"
    >
        {#each projects as project, i (project.href + project.title)}
            <li
                data-tlxk="portfolio-wall-item"
                class={cn(
                    'group relative isolate flex items-end overflow-clip rounded-[calc(var(--radius)*2)] p-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring',
                    spans[i % spans.length],
                    tints[i % tints.length],
                )}
            >
                {#if project.image}
                    <img
                        src={project.image}
                        alt={project.alt ?? ''}
                        loading="lazy"
                        class="absolute inset-0 -z-1 size-full object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none"
                    />
                {/if}
                <div
                    class="rounded-[calc(var(--radius)*1.25)] bg-background/90 px-3 py-2 backdrop-blur-sm"
                >
                    <p class="text-xs text-muted-foreground">
                        {project.client}
                    </p>
                    <Heading as="h3" class="mb-0 text-sm font-semibold">
                        <a
                            href={project.href}
                            class="outline-none after:absolute after:inset-0"
                        >
                            {project.title}
                        </a>
                    </Heading>
                </div>
            </li>
        {/each}
    </ul>
</section>
