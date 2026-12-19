<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroGridStat = {
        value: string;
        label: string;
        note?: string;
    };

    export type HeroGridProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        actions?: Snippet;
        cells?: number[];
        stat?: HeroGridStat | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Quarterly survey',
        title = 'See where your team loses time',
        description = 'YourProject asks five short questions every quarter and shows which parts of the week your engineers would change first.',
        primary = { label: 'Run a survey', href: '#' },
        secondary = { label: 'See a sample report', href: '#' },
        actions,
        cells = [
            12, 34, 8, 56, 21, 77, 40, 18, 62, 30, 9, 45, 88, 27, 51, 15, 70,
            36, 24, 93, 58, 11, 42, 66, 19, 81, 33, 47, 6, 72,
        ],
        stat = {
            value: '64%',
            label: 'say code review waits too long',
            note: 'Survey of 1,800 engineers',
        },
        class: className,
        ...restProps
    }: HeroGridProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-grid"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-6 text-xs text-muted-foreground uppercase">
                {eyebrow}
            </p>
        {/if}
        <Heading as="h1" display class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <div class="mt-10 flex flex-wrap gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button href={primary.href} size="lg">{primary.label}</Button>
                {#if secondary}
                    <Button href={secondary.href} size="lg" variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <div class="relative mb-10">
        <div
            aria-hidden="true"
            class="grid grid-cols-6 gap-1.5 text-[0.7rem] tabular-nums sm:gap-2 sm:text-xs"
        >
            {#each cells as cell, i (i)}
                <span
                    style:--v={Math.max(0, Math.min(100, cell))}
                    style:transition-delay="{(i % 6) * 40 +
                        Math.floor(i / 6) * 60}ms"
                    class="grid aspect-square place-items-center rounded-[calc(var(--radius)*0.75)] bg-[color-mix(in_oklab,var(--primary)_calc(var(--v)*0.9%),var(--muted))] text-[color-mix(in_oklab,var(--foreground)_70%,transparent)] transition-[opacity,scale] duration-500 ease-out starting:scale-90 starting:opacity-0 motion-reduce:transition-none data-[hot]:text-primary-foreground"
                    data-hot={cell >= 70 || undefined}
                >
                    {cell}
                </span>
            {/each}
        </div>

        {#if stat}
            <figure
                class="absolute -right-2 -bottom-10 max-w-56 rounded-[calc(var(--radius)*1.5)] border bg-card p-5 text-card-foreground shadow-lg sm:-right-6"
            >
                <p class="font-heading text-4xl font-semibold tracking-tight">
                    {stat.value}
                </p>
                <p class="mt-1 text-sm text-pretty">{stat.label}</p>
                {#if stat.note}
                    <figcaption class="mt-3 text-xs text-muted-foreground">
                        {stat.note}
                    </figcaption>
                {/if}
            </figure>
        {/if}
    </div>
</section>
