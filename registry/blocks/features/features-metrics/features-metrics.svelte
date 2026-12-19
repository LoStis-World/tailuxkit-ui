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
        eyebrow = 'Measured on every deploy',
        title = 'Fast pages you can prove',
        description = 'Each deploy runs the same checks and shows you the numbers, so you spot a slow image before your visitors do.',
        scores = {
            title: 'Lighthouse on every build',
            description:
                'Mobile scores from the latest deploy, measured on a throttled phone profile.',
            items: [
                { label: 'Performance', value: 98 },
                { label: 'Accessibility', value: 100 },
                { label: 'Best practices', value: 100 },
                { label: 'SEO', value: 100 },
            ],
        },
        files = {
            title: 'Plain files out',
            description:
                'The build is HTML, CSS and a little JavaScript. Open the folder and read it.',
            items: [
                { name: 'dist/' },
                { name: 'index.html', depth: 1, note: '6 kB' },
                { name: 'pricing/', depth: 1 },
                { name: 'index.html', depth: 2, note: '4 kB' },
                { name: 'assets/', depth: 1 },
                { name: 'app.css', depth: 2, note: '9 kB' },
                { name: 'app.js', depth: 2, note: '14 kB' },
            ],
        },
        figures = [
            {
                value: '0.9 s',
                label: 'Largest paint',
                description: 'Median on a mid-range phone over 4G.',
            },
            {
                value: '14 kB',
                label: 'JavaScript',
                description: 'Sent to the home page, compressed.',
            },
        ],
        checks = {
            title: 'Checked before it goes live',
            description:
                'A deploy stops when one of these fails, and the log says which page broke it.',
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
        'flex flex-col gap-6 rounded-[calc(var(--radius)*1.5)] border bg-card p-5 sm:p-6 text-card-foreground';
</script>

{#snippet cardText(heading: string, text?: string)}
    <div class="mt-auto">
        <Heading as="h3" class="mb-0 text-lg/snug">{heading}</Heading>
        {#if text}
            <p class="mt-2 text-pretty text-muted-foreground">{text}</p>
        {/if}
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="features-metrics"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul role="list" class="mt-14 grid gap-4 grid-cols-2 lg:grid-cols-3">
        <li class={cn(card, 'col-span-2')}>
            <ul
                role="list"
                class="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4"
            >
                {#each scores.items as score (score.label)}
                    <li class="flex flex-col items-center gap-3 text-center">
                        <RingProgress
                            value={score.value}
                            size={88}
                            thickness={6}
                            trackColor="color-mix(in oklab, var(--foreground) 10%, transparent)"
                            trigger="in-view"
                            aria-hidden="true"
                        >
                            <span class="text-xl font-semibold tabular-nums">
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

        <li class={cn(card, 'col-span-2 md:col-span-1 md:row-span-2')}>
            <ul role="list" class="font-mono text-sm">
                {#each files.items as file, i (i)}
                    <li
                        style:--depth={file.depth ?? 0}
                        class="flex items-baseline justify-between gap-3 border-b border-dashed py-2 ps-[calc(var(--depth)*1.25rem)] last:border-b-0"
                    >
                        <span
                            class={file.name.endsWith('/')
                                ? 'text-muted-foreground'
                                : ''}
                        >
                            {file.name}
                        </span>
                        {#if file.note}
                            <span class="text-xs text-muted-foreground">
                                {file.note}
                            </span>
                        {/if}
                    </li>
                {/each}
            </ul>
            {@render cardText(files.title, files.description)}
        </li>

        {#each figures as figure (figure.label)}
            <li class={card}>
                <p
                    class="font-heading text-4xl font-semibold tracking-tight tabular-nums sm:text-6xl"
                >
                    {figure.value}
                </p>
                {@render cardText(figure.label, figure.description)}
            </li>
        {/each}

        <li class={cn(card, 'col-span-2 lg:col-span-3')}>
            <ul role="list" class="flex flex-wrap gap-2">
                {#each checks.items as check (check)}
                    <li
                        class="inline-flex items-center gap-1.5 rounded-full border bg-foreground/[0.03] py-1.5 ps-2.5 pe-3.5 text-sm"
                    >
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="size-4 text-primary"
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
