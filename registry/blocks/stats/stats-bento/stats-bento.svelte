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
        'relative overflow-clip rounded-[calc(var(--radius)*3)] border bg-card p-7 text-card-foreground';
    const cities = [
        [38, 30],
        [52, 42],
        [30, 55],
        [61, 26],
        [45, 64],
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="stats-bento"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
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

    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <dl
            data-tlxk="stats-bento-lead"
            class={cn(
                tile,
                'flex min-h-96 flex-col bg-foreground text-background md:row-span-2 lg:col-span-2',
            )}
        >
            <div
                aria-hidden="true"
                class="absolute -right-[12%] -bottom-[24%] aspect-square w-[72%] text-primary"
            >
                <div
                    class="absolute inset-0 bg-[radial-gradient(circle,currentColor_1.3px,transparent_1.8px)] bg-size-[11px_11px] bg-center [mask-image:radial-gradient(closest-side,#000_0,#000_45%,rgb(0_0_0/0.35)_96%,transparent_100%)]"
                ></div>
                {#each cities as [x, y], i (i)}
                    <span
                        class="absolute size-2.5 -translate-1/2 rounded-full bg-background shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_70%,transparent)]"
                        style="left: {x}%; top: {y}%"
                    ></span>
                {/each}
            </div>
            <div class="relative flex grow flex-col">
                <dt class="order-2 mt-2 text-lg opacity-80">{lead.label}</dt>
                <dd
                    class="order-1 font-heading text-[clamp(4rem,2.5rem+6vw,7.5rem)]/none font-semibold tracking-tighter tabular-nums"
                >
                    {lead.value}
                </dd>
                {#if lead.description}
                    <dd
                        class="order-3 mt-auto max-w-56 pt-8 text-sm opacity-70"
                    >
                        {lead.description}
                    </dd>
                {/if}
            </div>
        </dl>

        {#each stats as stat (stat.label)}
            <dl
                data-tlxk="stats-bento-stat"
                class={cn(tile, 'flex flex-col-reverse justify-end gap-2')}
            >
                <dt class="text-sm text-pretty text-muted-foreground">
                    {stat.label}
                </dt>
                <dd
                    class="font-heading text-5xl font-semibold tracking-tight tabular-nums"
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
                <blockquote
                    class="text-lg/relaxed text-pretty sm:text-xl/relaxed"
                >
                    <p>{quote.text}</p>
                </blockquote>
                <figcaption class="mt-auto pt-6 text-sm">
                    <span class="block font-semibold">{quote.name}</span>
                    {#if quote.role}
                        <span class="block opacity-80">{quote.role}</span>
                    {/if}
                </figcaption>
            </figure>
        {/if}
    </div>
</section>
