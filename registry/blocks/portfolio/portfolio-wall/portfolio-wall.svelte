<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioWallProject = {
        title: string;
        client: string;
        href: string;
        image?: PictureSource;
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
    import { Picture } from '@/components/picture';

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
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-wall"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div class="max-w-2xl">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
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
        class="mt-12 grid auto-rows-[15rem] gap-4 sm:mt-16 sm:grid-flow-dense sm:grid-cols-4 sm:auto-rows-[14rem]"
    >
        {#each projects as project, i (project.href + project.title)}
            <li
                data-tlxk="portfolio-wall-item"
                class={cn(
                    'group relative isolate flex items-end overflow-clip rounded-[calc(var(--radius)*2.5)] bg-foreground/10 p-3 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring',
                    spans[i % spans.length],
                )}
            >
                {#if project.image}
                    <Picture
                        box={3 / 4}
                        sizes={(zoom) =>
                            `(min-width: 80rem) ${zoom * 34}rem, (min-width: 48rem) ${zoom * 47}vw, 92vw`}
                        src={project.image}
                        alt={project.alt ?? ''}
                        loading="lazy"
                        class="absolute inset-0 -z-1 size-full object-cover group-hover:scale-105 group-has-focus-visible:scale-105 motion-safe:transition-[scale] motion-safe:duration-[calc(900ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                    />
                {/if}
                <div
                    class="rounded-[calc(var(--radius)*1.75)] bg-background px-4 py-3"
                >
                    <Heading as="h3" class="mb-0 text-base/snug">
                        <a
                            href={project.href}
                            class="outline-none after:absolute after:inset-0"
                        >
                            {project.title}
                        </a>
                    </Heading>
                    <p class="mt-0.5 text-sm text-muted-foreground">
                        {project.client}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</section>
