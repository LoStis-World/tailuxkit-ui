<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PortfolioCasefileProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        label?: string;
        title?: string;
        swatches?: string[];
        labels?: {
            description: string;
            deliverables: string;
            industry: string;
        };
        description?: string;
        deliverables?: string[];
        industry?: string;
        year?: string;
        cta?: { label: string; href: string };
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        label = 'Case 03',
        title = 'Ostra, a bakery that outgrew its paper bags',
        swatches = ['#e8d5b5', '#c2410c', '#1c1917', '#f5f5f4'],
        labels = {
            description: 'Description',
            deliverables: 'Deliverables',
            industry: 'Industry',
        },
        description = 'Three shops, one oven and a name nobody could spell. We kept the warmth of the old shop sign and built a system that works on a bag, a van and a phone screen.',
        deliverables = [
            'Brand identity',
            'Packaging',
            'Online ordering',
            'Shop signage',
        ],
        industry = 'Food and drink',
        year = '2025',
        cta = { label: 'Read the case study', href: '#' },
        media,
        class: className,
        ...restProps
    }: PortfolioCasefileProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="portfolio-casefile"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="flex items-center justify-between gap-6 border-b pb-5">
        <p class="text-sm text-muted-foreground">
            {label}{#if year}<span aria-hidden="true" class="mx-2">·</span><span
                    class="sr-only"
                >
                    ,
                </span>{year}{/if}
        </p>
        {#if swatches.length}
            <ul aria-hidden="true" class="flex -space-x-1.5">
                {#each swatches as color (color)}
                    <li
                        class="size-6 rounded-full border-2 border-background shadow-sm"
                        style="background: {color}"
                    ></li>
                {/each}
            </ul>
        {/if}
    </div>

    <Heading
        as="h2"
        class="mt-8 mb-0 max-w-4xl text-[clamp(2.25rem,1.4rem+3.4vw,4.25rem)]/[1.05] text-balance"
    >
        {title}
    </Heading>

    <dl class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <div class="sm:col-span-2 lg:col-span-1">
            <dt
                class="text-xs font-medium tracking-wide text-muted-foreground uppercase"
            >
                {labels.description}
            </dt>
            <dd class="mt-3 max-w-prose text-pretty">{description}</dd>
        </div>
        <div>
            <dt
                class="text-xs font-medium tracking-wide text-muted-foreground uppercase"
            >
                {labels.deliverables}
            </dt>
            <dd class="mt-3">
                <ul role="list" class="grid gap-1.5">
                    {#each deliverables as item (item)}
                        <li class="flex items-center gap-2">
                            <span
                                aria-hidden="true"
                                class="size-1.5 rounded-full bg-primary"
                            ></span>
                            {item}
                        </li>
                    {/each}
                </ul>
            </dd>
        </div>
        <div>
            <dt
                class="text-xs font-medium tracking-wide text-muted-foreground uppercase"
            >
                {labels.industry}
            </dt>
            <dd class="mt-3">{industry}</dd>
        </div>
    </dl>
    {#if cta}
        <p class="mt-8">
            <a
                href={cta.href}
                class="group/cta inline-flex items-center gap-2 font-medium underline-offset-4 outline-none hover:underline focus-visible:underline"
            >
                {cta.label}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="size-4 transition-transform group-hover/cta:translate-x-1 motion-reduce:transition-none"
                >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </a>
        </p>
    {/if}

    <div
        data-tlxk="portfolio-casefile-media"
        class="relative mt-12 aspect-[16/8] overflow-clip rounded-[calc(var(--radius)*3)] bg-[oklch(0.88_0_0)] dark:bg-[oklch(0.3_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
    >
        {#if media}
            {@render media()}
        {:else}
            <div
                aria-hidden="true"
                class="absolute inset-0 grid grid-cols-3 gap-[3%] p-[6%]"
            >
                <span
                    class="rounded-2xl bg-[oklch(0.8_0_0)] dark:bg-[oklch(0.38_0_0)]"
                ></span>
                <span
                    class="translate-y-[12%] rounded-2xl bg-[oklch(0.8_0_0)] dark:bg-[oklch(0.38_0_0)]"
                ></span>
                <span
                    class="rounded-2xl bg-[oklch(0.8_0_0)] dark:bg-[oklch(0.38_0_0)]"
                ></span>
            </div>
        {/if}
    </div>
</section>
