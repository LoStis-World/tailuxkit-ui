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
                title: 'Harbor Coffee',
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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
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

    <ol class="mt-12 border-b sm:mt-16">
        {#each projects as project (project.href + project.title)}
            <li
                class="group relative grid gap-x-8 gap-y-2 border-t py-8 outline-offset-[-2px] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ring md:grid-cols-[14rem_1fr_auto]"
            >
                <p class="text-muted-foreground tabular-nums md:pt-1">
                    {[project.category, project.year]
                        .filter(Boolean)
                        .join(', ')}
                </p>
                <div>
                    <Heading as="h3" class="mb-0">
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
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="mt-1.5 hidden size-6 md:block"
                >
                    <path
                        d="M5 12h14M13 6l6 6-6 6M-23 12h14M-15 6l6 6-6 6"
                        class="group-hover:translate-x-7 group-has-focus-visible:translate-x-7 motion-safe:transition-[translate] motion-safe:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                    />
                </svg>
            </li>
        {/each}
    </ol>
</section>
