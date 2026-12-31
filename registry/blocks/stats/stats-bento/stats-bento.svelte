<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StatsBentoStat = {
        value: string;
        label: string;
        description?: string;
    };

    export type StatsBentoProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        lead?: StatsBentoStat;
        stats?: StatsBentoStat[];
        quote?: { text: string; name: string; role?: string };
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'In numbers',
        title = 'Hot food, in more places every month',
        description = 'Local kitchens, riders on bikes and a kitchen-to-door time we measure on every order.',
        lead = {
            value: '120+',
            label: 'cities',
            description: 'From Tromsø to Lisbon, with new ones every month.',
        },
        stats = [
            { value: '18 min', label: 'average delivery time' },
            { value: '4.8', label: 'average rating from 2 million reviews' },
        ],
        quote = {
            text: 'Our Friday orders doubled in the first month, and the riders arrive before the food gets cold.',
            name: 'Marta Lindqvist',
            role: 'Owner, Lindqvist Noodle Bar',
        },
        class: className,
        ...restProps
    }: StatsBentoProps = $props();

    const tile =
        'relative overflow-clip rounded-[calc(var(--radius)*3)] border bg-card p-6 text-card-foreground sm:p-8';
    const cities = [
        [45, 64],
        [38, 30],
        [52, 42],
        [26, 50],
        [62, 24],
        [34, 72],
        [70, 45],
        [49, 14],
        [15, 38],
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="stats-bento"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-4xl sm:mb-16">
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

    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <dl
            data-tlxk="stats-bento-lead"
            class={cn(
                tile,
                'view-track flex min-h-[32rem] flex-col bg-foreground text-background md:row-span-2 lg:col-span-2',
            )}
        >
            <div
                aria-hidden="true"
                class="absolute -right-[38%] bottom-24 aspect-square w-full lg:-right-[14%] lg:-bottom-[22%] lg:w-[88%] text-primary"
            >
                <div
                    class="absolute inset-0 bg-[radial-gradient(circle,currentColor_1.3px,transparent_1.8px)] bg-size-[11px_11px] bg-center mask-[radial-gradient(closest-side,#000_0,#000_45%,rgb(0_0_0/0.35)_96%,transparent_100%)]"
                ></div>
                {#each cities as [x, y], i (i)}
                    <span
                        style:left="{x}%"
                        style:top="{y}%"
                        style:--view-from={0.1 + (i / cities.length) * 0.24}
                        style:--view-to={0.2 + (i / cities.length) * 0.24}
                        class="absolute size-3 -translate-1/2 rounded-full bg-background shadow-[0_0_0_5px_color-mix(in_oklab,var(--primary)_70%,transparent)] view-steps [--scale-from:0] [--scale-to:1] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-steps:view-scale]"
                    ></span>
                {/each}
            </div>
            <div class="relative flex grow flex-col">
                <dt class="order-2 mt-3 opacity-80">{lead.label}</dt>
                <dd
                    class="order-1 font-heading text-[clamp(5rem,3rem+8vw,10rem)]/none font-semibold tracking-tighter tabular-nums"
                >
                    {lead.value}
                </dd>
                {#if lead.description}
                    <dd
                        class="order-3 mt-auto max-w-48 pt-8 text-pretty opacity-70"
                    >
                        {lead.description}
                    </dd>
                {/if}
            </div>
        </dl>

        {#each stats as stat (stat.label)}
            <dl
                data-tlxk="stats-bento-stat"
                class={cn(tile, 'flex flex-col-reverse justify-between gap-10')}
            >
                <dt class="text-pretty text-muted-foreground">
                    {stat.label}
                </dt>
                <dd
                    class="font-heading text-5xl/none font-semibold tracking-tighter xl:text-6xl/none tabular-nums"
                >
                    {stat.value}
                </dd>
            </dl>
        {/each}

        {#if quote}
            <figure
                data-tlxk="stats-bento-quote"
                class={cn(
                    tile,
                    'flex flex-col bg-primary text-primary-foreground lg:col-span-2',
                )}
            >
                <blockquote class="text-pretty">
                    <p>{quote.text}</p>
                </blockquote>
                <figcaption class="mt-auto pt-10">
                    <span class="block font-medium">{quote.name}</span>
                    {#if quote.role}
                        <span class="block opacity-80">{quote.role}</span>
                    {/if}
                </figcaption>
            </figure>
        {/if}
    </div>
</section>
