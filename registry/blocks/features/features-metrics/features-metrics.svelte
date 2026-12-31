<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FeaturesMetricsScore = { label: string; value: number };

    export type FeaturesMetricsFigure = {
        value: string;
        label: string;
        description?: string;
    };

    export type FeaturesMetricsFile = {
        name: string;
        depth?: number;
        note?: string;
    };

    export type FeaturesMetricsCard<T> = {
        title: string;
        description?: string;
        items: T[];
    };

    export type FeaturesMetricsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        scores?: FeaturesMetricsCard<FeaturesMetricsScore>;
        files?: FeaturesMetricsCard<FeaturesMetricsFile>;
        figures?: FeaturesMetricsFigure[];
        checks?: FeaturesMetricsCard<string>;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { RingProgress } from '@/components/ring-progress';

    let {
        ref = $bindable(null),
        eyebrow = 'Your booking page',
        title = 'Open before they look away',
        description = 'Clients book on the bus, between two stops. We measure your page after every change, so it stays quick.',
        scores = {
            title: 'Lighthouse after every change',
            description:
                'Mobile scores, measured on a throttled phone profile.',
            items: [
                { label: 'Performance', value: 98 },
                { label: 'Accessibility', value: 100 },
                { label: 'Best practices', value: 100 },
                { label: 'SEO', value: 100 },
            ],
        },
        files = {
            title: 'Your data as plain files',
            description: 'Export any time. Open the folder and read it.',
            items: [
                { name: 'export/' },
                { name: 'clients.csv', depth: 1, note: '48 kB' },
                { name: 'bookings/', depth: 1 },
                { name: '2025.csv', depth: 2, note: '210 kB' },
                { name: '2026.csv', depth: 2, note: '96 kB' },
                { name: 'invoices.pdf', depth: 1, note: '1.2 MB' },
            ],
        },
        figures = [
            {
                value: '0.9 s',
                label: 'until your page is there',
                description: 'Median on a mid-range phone over 4G.',
            },
            {
                value: '14 kB',
                label: 'of JavaScript',
                description: 'All the booking page needs, compressed.',
            },
        ],
        checks = {
            title: 'Checked before it goes live',
            description: 'A change waits when one of these fails.',
            items: [
                'HTTPS everywhere',
                'Image sizes',
                'Alt text',
                'Cache headers',
                'No layout shift',
                'Broken links',
                'Sitemap',
            ],
        },
        class: className,
        ...restProps
    }: FeaturesMetricsProps = $props();

    const card =
        'flex flex-col gap-8 rounded-[calc(var(--radius)*3)] border bg-card p-6 text-card-foreground sm:p-8';
</script>

{#snippet cardText(heading: string, text?: string)}
    <div class="mt-auto">
        <Heading as="h3" class="mb-0 text-xl/snug tracking-tight text-current">
            {heading}
        </Heading>
        {#if text}
            <p class="mt-2 max-w-sm text-pretty opacity-70">{text}</p>
        {/if}
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="features-metrics"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-4xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul
        role="list"
        class="mt-12 grid gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-3"
    >
        {#each figures.slice(0, 1) as figure (figure.label)}
            <li
                data-tlxk="features-metrics-lead"
                class={cn(
                    card,
                    'min-h-80 border-transparent bg-foreground text-background md:col-span-2 lg:min-h-[28rem]',
                )}
            >
                <p
                    class="font-heading text-[clamp(5rem,3rem+10vw,13rem)]/[0.85] font-semibold tracking-tighter whitespace-nowrap tabular-nums"
                >
                    {figure.value}
                </p>
                {@render cardText(figure.label, figure.description)}
            </li>
        {/each}

        <li class={cn(card, 'md:max-lg:col-span-2')}>
            <ul
                role="list"
                class="grid grid-cols-2 gap-x-4 gap-y-8 md:max-lg:grid-cols-4"
            >
                {#each scores.items as score (score.label)}
                    <li class="flex flex-col items-center gap-3 text-center">
                        <RingProgress
                            value={score.value}
                            size={96}
                            thickness={6}
                            trackColor="color-mix(in oklab, var(--foreground) 10%, transparent)"
                            trigger="in-view"
                            aria-hidden="true"
                        >
                            <span class="text-2xl font-semibold tabular-nums">
                                {score.value}
                            </span>
                        </RingProgress>
                        <span class="text-sm text-muted-foreground">
                            {score.label}<span class="sr-only">
                                : {score.value}
                            </span>
                        </span>
                    </li>
                {/each}
            </ul>
            {@render cardText(scores.title, scores.description)}
        </li>

        {#each figures.slice(1) as figure (figure.label)}
            <li class={card}>
                <p
                    class="font-heading text-6xl/none font-semibold tracking-tighter whitespace-nowrap tabular-nums sm:text-7xl/none"
                >
                    {figure.value}
                </p>
                {@render cardText(figure.label, figure.description)}
            </li>
        {/each}

        <li class={card}>
            <ul role="list" class="font-mono text-sm">
                {#each files.items as file, i (i)}
                    <li
                        style:--depth={file.depth ?? 0}
                        class="flex items-baseline justify-between gap-3 border-b py-2.5 ps-[calc(var(--depth)*1.25rem)]"
                    >
                        <span
                            class={file.name.endsWith('/')
                                ? 'text-muted-foreground'
                                : ''}
                        >
                            {file.name}
                        </span>
                        {#if file.note}
                            <span class="text-muted-foreground">
                                {file.note}
                            </span>
                        {/if}
                    </li>
                {/each}
            </ul>
            {@render cardText(files.title, files.description)}
        </li>

        <li class={cn(card, 'md:max-lg:col-span-2')}>
            <ul role="list" class="grid gap-3 md:max-lg:grid-cols-2">
                {#each checks.items as check (check)}
                    <li class="flex items-center gap-3">
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="size-5 shrink-0 text-[var(--primary-text,var(--primary))]"
                        >
                            <path d="m5 10.5 3 3 7-7" />
                        </svg>
                        {check}
                    </li>
                {/each}
            </ul>
            {@render cardText(checks.title, checks.description)}
        </li>
    </ul>
</section>
