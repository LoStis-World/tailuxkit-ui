<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioPeekProject = {
        title: string;
        kind?: string;
        year?: string;
        image?: string;
        href: string;
    };

    export type PortfolioPeekProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        projects?: PortfolioPeekProject[];
        openLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import {
        InteractiveCursor,
        type ActiveDataValue,
    } from '@/components/interactive-cursor';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        eyebrow = 'Selected houses',
        title = 'Built between the fjord and the road',
        projects = [
            {
                title: 'Boathouse 9',
                kind: 'Conversion',
                year: '2026',
                href: '#',
            },
            {
                title: 'Slate House',
                kind: 'New build',
                year: '2025',
                href: '#',
            },
            { title: 'Long Cabin', kind: 'New build', year: '2024', href: '#' },
            {
                title: 'School Annex',
                kind: 'Extension',
                year: '2023',
                href: '#',
            },
            { title: 'Ferry Kiosk', kind: 'Public', year: '2022', href: '#' },
        ],
        openLabel = 'Open',
        class: className,
        ...restProps
    }: PortfolioPeekProps = $props();

    const shades = [14, 22, 10, 18, 26];

    let active = $state<ActiveDataValue>({
        activeDataName: '',
        activeDataElement: null,
    });
    let last = $state(0);

    const open = $derived(active.activeDataElement !== null);

    function remember(index: number) {
        last = index;
    }
</script>

{#snippet picture(project: PortfolioPeekProject, i: number, className: string)}
    <div
        style:--shade="{shades[i % shades.length]}%"
        class={cn(
            'bg-[color-mix(in_oklab,var(--foreground)_var(--shade),var(--background))]',
            className,
        )}
    >
        {#if project.image}
            <img
                src={project.image}
                alt=""
                loading="lazy"
                class="size-full object-cover"
            />
        {/if}
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="portfolio-peek"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    {#if eyebrow}
        <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
    {/if}
    <Heading as="h2" class="mb-12 max-w-2xl">{title}</Heading>

    <ul
        role="list"
        data-interactive-cursor-area={uid}
        class="group/list border-t"
    >
        {#each projects as project, i (i)}
            <li
                data-interactive-cursor="project"
                onpointerenter={() => remember(i)}
                class="relative flex items-center gap-4 max-[22.5rem]:gap-3 border-b py-5 motion-safe:transition-opacity motion-safe:duration-300 lg:gap-8 lg:py-7 lg:group-has-[a:hover]/list:not-has-[a:hover]:opacity-40"
            >
                {@render picture(
                    project,
                    i,
                    'aspect-4/3 w-20 max-[22.5rem]:w-16 shrink-0 overflow-hidden rounded-lg lg:motion-safe:pointer-fine:hidden',
                )}
                <Heading
                    as="h3"
                    class="me-auto mb-0 text-2xl sm:text-3xl lg:text-5xl"
                >
                    <a
                        href={project.href}
                        class="rounded-sm outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                    >
                        {project.title}
                    </a>
                </Heading>
                <p class="text-end text-sm text-muted-foreground">
                    {project.kind}
                    {#if project.year}
                        <span class="block tabular-nums">{project.year}</span>
                    {/if}
                </p>
            </li>
        {/each}
    </ul>

    <InteractiveCursor
        area={uid}
        defaultSize={72}
        duration={600}
        easing="cubic-bezier(0.16, 1, 0.3, 1)"
        bind:activeDataValue={active}
    >
        <div
            data-tlxk="portfolio-peek-window"
            data-open={open ? '' : undefined}
            class="absolute top-1/2 left-1/2 aspect-4/3 w-80 -translate-1/2 scale-75 overflow-hidden rounded-2xl opacity-0 shadow-2xl data-open:scale-100 data-open:opacity-100 motion-safe:transition-[scale,opacity] motion-safe:duration-300"
        >
            <div
                style:translate="0 {last * -100}%"
                class="size-full motion-safe:transition-[translate] motion-safe:duration-500 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))]"
            >
                {#each projects as project, i (i)}
                    {@render picture(project, i, 'size-full')}
                {/each}
            </div>
        </div>
        <span
            data-open={open ? '' : undefined}
            class="relative grid size-full scale-0 place-items-center rounded-full bg-primary text-sm font-medium text-primary-foreground data-open:scale-100 motion-safe:transition-[scale] motion-safe:duration-300"
        >
            {openLabel}
        </span>
    </InteractiveCursor>
</section>
