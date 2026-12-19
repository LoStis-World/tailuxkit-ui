<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioProject = {
        title: string;
        description?: string;
        category?: string;
        year?: string;
        href: string;
    };

    export type PortfolioListProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        projects?: PortfolioProject[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Selected work',
        title = 'Things we made with good people',
        description = 'A few projects from the last three years. Ask us for the full list.',
        projects = [
            {
                title: 'Harbour Coffee',
                description:
                    'A new identity and bag system for a roastery that sells to forty cafés.',
                category: 'Brand identity',
                year: '2026',
                href: '#',
            },
            {
                title: 'Kettle & Co',
                description:
                    'Packaging for a range of kitchen tools, printed in two colors to keep costs down.',
                category: 'Packaging',
                year: '2025',
                href: '#',
            },
            {
                title: 'Field Notes Archive',
                description:
                    'A website for a photo archive with 12,000 pictures and a search that works on a phone.',
                category: 'Website',
                year: '2025',
                href: '#',
            },
            {
                title: 'Alma Ceramics',
                description:
                    'Signage and a shop front for a pottery studio in an old print works.',
                category: 'Signage',
                year: '2024',
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: PortfolioListProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-list"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="grid gap-6 md:grid-cols-2 md:items-end">
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>
        {#if description}
            <p
                class="text-pretty text-muted-foreground md:justify-self-end md:text-right"
            >
                {description}
            </p>
        {/if}
    </div>

    <ol class="mt-12 border-b">
        {#each projects as project (project.href + project.title)}
            <li
                class="group relative grid gap-2 border-t py-7 transition-colors outline-offset-[-2px] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ring md:grid-cols-[12rem_1fr_auto] md:gap-8"
            >
                <p class="text-xs text-muted-foreground uppercase">
                    {project.category}
                    {#if project.year}
                        <span aria-hidden="true">·</span>
                        {project.year}
                    {/if}
                </p>
                <div>
                    <Heading
                        as="h3"
                        class="mb-0 text-2xl font-semibold tracking-tight sm:text-3xl"
                    >
                        <a
                            href={project.href}
                            class="static outline-none after:absolute after:inset-0"
                        >
                            {project.title}
                        </a>
                    </Heading>
                    {#if project.description}
                        <p
                            class="mt-2 max-w-xl text-pretty text-muted-foreground"
                        >
                            {project.description}
                        </p>
                    {/if}
                </div>
                <span
                    aria-hidden="true"
                    class="hidden size-12 place-items-center self-center rounded-full border transition-[background-color,color,translate] group-hover:translate-x-1 group-hover:bg-foreground group-hover:text-background motion-reduce:transition-none md:grid"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-5"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </span>
            </li>
        {/each}
    </ol>
</section>
