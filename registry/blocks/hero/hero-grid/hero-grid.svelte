<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroGridStat = {
        value: string;
        label: string;
        note?: string;
    };

    export type HeroGridRow = { label: string; values: number[] };

    export type HeroGridProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        actions?: Snippet;
        gridLabel?: string;
        columns?: string[];
        rows?: HeroGridRow[];
        highlight?: number;
        stat?: HeroGridStat | null;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Quarterly survey',
        title = 'See where your team loses time',
        description = 'YourProject asks five short questions every quarter and shows which parts of the week your engineers would change first.',
        primary = { label: 'Run a survey', href: '#' },
        secondary = { label: 'See a sample report', href: '#' },
        actions,
        gridLabel = 'Hours lost per person and day',
        columns = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        rows = [
            { label: 'Meetings', values: [1.5, 0.5, 2, 1, 0.5] },
            { label: 'Code review', values: [2, 2.5, 3, 2.5, 1.5] },
            { label: 'Slow builds', values: [0.5, 1, 1, 0.5, 1] },
            { label: 'Searching', values: [1, 0.5, 0.5, 1, 0.5] },
            { label: 'Planning', values: [1, 0, 0.5, 0, 1] },
        ],
        highlight = 1,
        stat = {
            value: '64%',
            label: 'say code review waits too long',
            note: 'Survey of 1,800 engineers',
        },
        effect = 'none',
        class: className,
        ...restProps
    }: HeroGridProps = $props();

    const most = $derived(Math.max(...rows.flatMap(({ values }) => values), 1));
</script>

<section
    bind:this={ref}
    data-tlxk="hero-grid"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h1" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <div class="mt-10 flex flex-wrap gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <ActionButton size="lg" href={primary.href} {effect}>
                    {primary.label}
                </ActionButton>
                {#if secondary}
                    <Button size="lg" href={secondary.href} variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <figure
        class="rounded-[calc(var(--radius)*3)] border bg-card p-4 text-card-foreground sm:p-8"
    >
        <div
            aria-hidden="true"
            class="grid gap-1.5 text-sm tabular-nums sm:gap-2"
        >
            <div
                style:--columns={columns.length}
                class="grid grid-cols-[6rem_repeat(var(--columns),minmax(0,1fr))] gap-1.5 pb-1 text-muted-foreground sm:grid-cols-[7.5rem_repeat(var(--columns),minmax(0,1fr))] sm:gap-2"
            >
                <span></span>
                {#each columns as column (column)}
                    <span class="text-center">{column}</span>
                {/each}
            </div>
            {#each rows as row, r (row.label)}
                <div
                    data-tlxk="hero-grid-row"
                    data-highlight={r === highlight || undefined}
                    style:--columns={columns.length}
                    class="group/row grid grid-cols-[6rem_repeat(var(--columns),minmax(0,1fr))] items-center gap-1.5 sm:grid-cols-[7.5rem_repeat(var(--columns),minmax(0,1fr))] sm:gap-2"
                >
                    <span
                        class="text-muted-foreground group-data-highlight/row:font-semibold group-data-highlight/row:text-foreground sm:text-base"
                    >
                        {row.label}
                    </span>
                    {#each row.values as value, c (c)}
                        <span
                            style:--tint="{4 + (value / most) * 22}%"
                            style:transition-delay="{150 + (r + c) * 70}ms"
                            class="grid h-12 place-items-center rounded-[calc(var(--radius)*0.9)] bg-[color-mix(in_oklab,var(--foreground)_var(--tint),var(--card))] transition-[opacity,scale] duration-800 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-highlight/row:bg-primary group-data-highlight/row:font-semibold group-data-highlight/row:text-primary-foreground motion-reduce:transition-none sm:h-16 sm:text-base starting:scale-50 starting:opacity-0"
                        >
                            {value}
                        </span>
                    {/each}
                </div>
            {/each}
            {#if gridLabel}
                <p class="pt-2 text-muted-foreground">{gridLabel}</p>
            {/if}
        </div>

        {#if stat}
            <figcaption
                class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-6"
            >
                <span
                    class="font-heading text-6xl font-semibold tracking-tight tabular-nums"
                >
                    {stat.value}
                </span>
                <span class="max-w-60 text-pretty">
                    {stat.label}
                    {#if stat.note}
                        <span class="block text-sm text-muted-foreground">
                            {stat.note}
                        </span>
                    {/if}
                </span>
            </figcaption>
        {/if}
    </figure>
</section>
