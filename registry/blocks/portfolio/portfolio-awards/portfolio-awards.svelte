<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioAward = {
        client: string;
        award: string;
        project: string;
        year: string;
        href?: string;
    };

    export type PortfolioAwardsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        caption?: string;
        labels?: {
            client: string;
            award: string;
            project: string;
            year: string;
        };
        items?: PortfolioAward[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Recognition',
        title = 'Awards and mentions',
        description = 'Juries liked these too. Most of them started as a small brief.',
        caption = 'Awards won by the studio, newest first',
        labels = {
            client: 'Client',
            award: 'Award',
            project: 'Project',
            year: 'Year',
        },
        items = [
            {
                client: 'Halden',
                award: 'Site of the Day',
                project: 'Halden ferry timetable',
                year: '2026',
                href: '#',
            },
            {
                client: 'Ostra',
                award: 'Best identity, gold',
                project: 'Ostra bakery rebrand',
                year: '2025',
                href: '#',
            },
            {
                client: 'Pinecast',
                award: 'Honorable mention',
                project: 'Pinecast listening app',
                year: '2025',
                href: '#',
            },
            {
                client: 'Marlow',
                award: 'Best use of type',
                project: 'Marlow annual report',
                year: '2024',
                href: '#',
            },
            {
                client: 'Brightfold',
                award: 'Shortlist',
                project: 'Brightfold store',
                year: '2023',
            },
        ],
        class: className,
        ...restProps
    }: PortfolioAwardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-awards"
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

    <table class="mt-12 w-full border-collapse text-left sm:mt-16">
        <caption class="sr-only">{caption}</caption>
        <thead>
            <tr class="border-b text-muted-foreground">
                <th
                    scope="col"
                    class="hidden py-3 pr-4 font-normal sm:table-cell"
                >
                    {labels.client}
                </th>
                <th scope="col" class="py-3 pr-4 font-normal">
                    {labels.award}
                </th>
                <th scope="col" class="py-3 pr-4 font-normal">
                    {labels.project}
                </th>
                <th scope="col" class="py-3 text-right font-normal">
                    {labels.year}
                </th>
            </tr>
        </thead>
        <tbody>
            {#each items as item (item.project)}
                <tr
                    data-tlxk="portfolio-awards-row"
                    class="group/row relative border-b bg-[linear-gradient(var(--primary),var(--primary))] bg-size-[0%_100%] bg-no-repeat hover:bg-size-[100%_100%] has-focus-visible:bg-size-[100%_100%] motion-safe:transition-[background-size] motion-safe:duration-[calc(700ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                >
                    <td
                        class="group-hover/row:text-primary-foreground group-has-focus-visible/row:text-primary-foreground motion-safe:transition-[color] motion-safe:duration-[calc(120ms*var(--motion-tempo,1))] motion-safe:delay-[calc(200ms*var(--motion-tempo,1))] motion-safe:group-hover/row:delay-[calc(0ms*var(--motion-tempo,1))] motion-safe:group-has-focus-visible/row:delay-[calc(0ms*var(--motion-tempo,1))] hidden py-6 pr-4 pl-0 font-medium sm:table-cell sm:w-1/4"
                    >
                        <span
                            class="inline-block group-hover/row:translate-x-4 group-has-focus-visible/row:translate-x-4 motion-safe:transition-[translate] motion-safe:duration-[calc(700ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                        >
                            {item.client}
                        </span>
                    </td>
                    <td
                        class="group-hover/row:text-primary-foreground group-has-focus-visible/row:text-primary-foreground motion-safe:transition-[color] motion-safe:duration-[calc(120ms*var(--motion-tempo,1))] motion-safe:delay-[calc(60ms*var(--motion-tempo,1))] motion-safe:group-hover/row:delay-[calc(10ms*var(--motion-tempo,1))] motion-safe:group-has-focus-visible/row:delay-[calc(10ms*var(--motion-tempo,1))] py-6 pr-4 sm:w-1/4"
                    >
                        {item.award}
                    </td>
                    <td
                        class="group-hover/row:text-primary-foreground group-has-focus-visible/row:text-primary-foreground motion-safe:transition-[color] motion-safe:duration-[calc(120ms*var(--motion-tempo,1))] motion-safe:delay-[calc(0ms*var(--motion-tempo,1))] motion-safe:group-hover/row:delay-[calc(50ms*var(--motion-tempo,1))] motion-safe:group-has-focus-visible/row:delay-[calc(50ms*var(--motion-tempo,1))] py-6 pr-4"
                    >
                        {#if item.href}
                            <a
                                href={item.href}
                                class="font-medium outline-none after:absolute after:inset-0 focus-visible:underline"
                            >
                                {item.project}
                            </a>
                        {:else}
                            <span class="font-medium">{item.project}</span>
                        {/if}
                        <span class="mt-0.5 block text-sm sm:hidden">
                            {item.client}
                        </span>
                    </td>
                    <td
                        class="group-hover/row:text-primary-foreground group-has-focus-visible/row:text-primary-foreground motion-safe:transition-[color] motion-safe:duration-[calc(120ms*var(--motion-tempo,1))] motion-safe:delay-[calc(0ms*var(--motion-tempo,1))] motion-safe:group-hover/row:delay-[calc(220ms*var(--motion-tempo,1))] motion-safe:group-has-focus-visible/row:delay-[calc(220ms*var(--motion-tempo,1))] py-6 text-right tabular-nums"
                    >
                        <span
                            class="inline-block group-hover/row:-translate-x-4 group-has-focus-visible/row:-translate-x-4 motion-safe:transition-[translate] motion-safe:duration-[calc(700ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                        >
                            {item.year}
                        </span>
                    </td>
                </tr>
            {/each}
        </tbody>
    </table>
</section>
