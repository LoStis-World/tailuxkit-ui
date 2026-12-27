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
                award: 'Honourable mention',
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
    <div class="mb-12 grid gap-4 md:grid-cols-2 md:items-end">
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>
        {#if description}
            <p class="text-lg text-pretty text-muted-foreground md:text-right">
                {description}
            </p>
        {/if}
    </div>

    <table class="w-full border-collapse text-left">
        <caption class="sr-only">{caption}</caption>
        <thead>
            <tr
                class="border-b text-xs font-medium tracking-wide text-muted-foreground uppercase"
            >
                <th
                    scope="col"
                    class="hidden py-3 pr-4 font-medium sm:table-cell"
                >
                    {labels.client}
                </th>
                <th scope="col" class="py-3 pr-4 font-medium">
                    {labels.award}
                </th>
                <th scope="col" class="py-3 pr-4 font-medium">
                    {labels.project}
                </th>
                <th scope="col" class="py-3 text-right font-medium">
                    {labels.year}
                </th>
            </tr>
        </thead>
        <tbody>
            {#each items as item (item.project)}
                <tr
                    data-tlxk="portfolio-awards-row"
                    class="group/row relative border-b bg-[linear-gradient(var(--primary),var(--primary))] bg-size-[0%_100%] bg-no-repeat transition-[background-size,color] duration-500 ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] hover:bg-size-[100%_100%] hover:text-primary-foreground has-focus-visible:bg-size-[100%_100%] has-focus-visible:text-primary-foreground motion-reduce:transition-none"
                >
                    <td
                        class="hidden py-6 pr-4 pl-0 font-heading text-lg font-semibold tracking-tight sm:table-cell sm:w-1/4"
                    >
                        <span
                            class="inline-block transition-transform duration-500 group-hover/row:translate-x-4 group-has-focus-visible/row:translate-x-4 motion-reduce:transition-none"
                        >
                            {item.client}
                        </span>
                    </td>
                    <td class="py-6 pr-4 text-sm sm:w-1/4 sm:text-base">
                        {item.award}
                    </td>
                    <td class="py-6 pr-4 text-sm sm:text-base">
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
                        <span class="mt-0.5 block text-xs opacity-70 sm:hidden">
                            {item.client}
                        </span>
                    </td>
                    <td class="py-6 text-right text-sm tabular-nums">
                        <span
                            class="inline-block transition-transform duration-500 group-hover/row:-translate-x-4 group-has-focus-visible/row:-translate-x-4 motion-reduce:transition-none"
                        >
                            {item.year}
                        </span>
                    </td>
                </tr>
            {/each}
        </tbody>
    </table>
</section>
