<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioPeekProject = {
        title: string;
        kind?: string;
        year?: string;
        image?: PictureSource;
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
    import { Picture } from '@/components/picture';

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
            <Picture
                box={4 / 3}
                sizes={(zoom) => `${zoom * 20}rem`}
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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if eyebrow}
        <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
    {/if}
    <Heading as="h2" class="mb-12 max-w-2xl sm:mb-16">{title}</Heading>

    <ul
        role="list"
        data-interactive-cursor-area={uid}
        class="group/list border-t"
    >
        {#each projects as project, i (i)}
            <li
                data-interactive-cursor="project"
                onpointerenter={() => remember(i)}
                class="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 max-[22.5rem]:gap-x-3 lg:flex border-b py-6 motion-safe:transition-opacity motion-safe:duration-300 lg:gap-8 lg:py-8 lg:group-has-[a:hover]/list:not-has-[a:hover]:opacity-40"
            >
                {@render picture(
                    project,
                    i,
                    'row-span-2 aspect-4/3 w-20 max-[22.5rem]:w-16 shrink-0 overflow-clip rounded-[calc(var(--radius)*1.25)] lg:motion-safe:pointer-fine:hidden',
                )}
                <Heading as="h3" class="mb-0 self-end lg:me-auto lg:self-auto">
                    <a
                        href={project.href}
                        class="rounded-sm outline-none after:absolute after:inset-0 focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                    >
                        {project.title}
                    </a>
                </Heading>
                <p
                    class="self-start text-muted-foreground tabular-nums lg:self-auto"
                >
                    {[project.kind, project.year].filter(Boolean).join(', ')}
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
            class="absolute top-1/2 left-1/2 aspect-4/3 w-80 -translate-1/2 scale-75 overflow-clip rounded-[calc(var(--radius)*2.5)] opacity-0 shadow-xl data-open:scale-100 data-open:opacity-100 motion-safe:transition-[scale,opacity] motion-safe:duration-[calc(450ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
        >
            <div
                style:translate="0 {last * -100}%"
                class="size-full motion-safe:transition-[translate] motion-safe:duration-[calc(700ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
            >
                {#each projects as project, i (i)}
                    {@render picture(project, i, 'size-full')}
                {/each}
            </div>
        </div>
        <span
            data-open={open ? '' : undefined}
            class="relative grid size-full scale-0 place-items-center rounded-full bg-primary text-sm font-medium text-primary-foreground data-open:scale-100 motion-safe:transition-[scale] motion-safe:duration-[calc(450ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
        >
            {openLabel}
        </span>
    </InteractiveCursor>
</section>
