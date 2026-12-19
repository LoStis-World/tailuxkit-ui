<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollStackItem = {
        label?: string;
        title: string;
        description: string;
        image?: string;
        alt?: string;
    };

    export type ScrollStackProps<T extends ScrollStackItem = ScrollStackItem> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            items?: T[];
            media?: Snippet<[item: T, index: number]>;
            top?: string;
            shrink?: number;
        };
</script>

<script lang="ts" generics="T extends ScrollStackItem = ScrollStackItem">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import * as StickyStack from '@/components/sticky-stack';

    const defaultItems: ScrollStackItem[] = [
        {
            label: 'Plan',
            title: 'Every job on one board',
            description:
                'Drag a job to a day and the crew, the van and the materials follow. Nothing gets booked twice.',
        },
        {
            label: 'Quote',
            title: 'Quotes that write themselves',
            description:
                'Pick the rooms and the work. Prices come from your own list, and the customer signs on their phone.',
        },
        {
            label: 'Track',
            title: 'Hours without the spreadsheet',
            description:
                'The crew taps in and out on site. You see who worked where, and the timesheet is ready on Friday.',
        },
        {
            label: 'Handover',
            title: 'Signed off before the paint dries',
            description:
                'The customer gets photos and a checklist the moment a job is done, and signs it off on their phone.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'How it works',
        title = 'From first call to final handover',
        description = 'Four steps that used to live in four different apps.',
        items = defaultItems as T[],
        top = '2rem',
        shrink = 0.06,
        media,
        class: className,
        ...restProps
    }: ScrollStackProps<T> = $props();

    const surfaces = [
        'bg-card text-card-foreground',
        'bg-muted text-foreground',
        'bg-foreground text-background',
        'bg-primary text-primary-foreground',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="scroll-stack"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto mb-16 max-w-2xl text-center">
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

    <StickyStack.Root as="ol" {top} offset="1rem" gap="30vh" {shrink}>
        {#each items as item, i (item.title)}
            <StickyStack.Item as="li">
                <article
                    class={cn(
                        'grid min-h-[min(30rem,70dvh)] gap-8 overflow-clip rounded-[calc(var(--radius)*2.5)] border p-6 shadow-[0_-12px_40px_-24px_oklch(0_0_0/0.45)] sm:p-10 md:grid-cols-[1fr_1.1fr] md:items-center',
                        surfaces[i % surfaces.length],
                    )}
                >
                    <div>
                        <p
                            class="mb-6 flex items-center gap-3 text-sm font-medium"
                        >
                            <span
                                class="grid size-8 place-items-center rounded-full border border-current/30 tabular-nums"
                            >
                                {i + 1}
                            </span>
                            {item.label}
                        </p>
                        <Heading
                            as="h3"
                            class="mb-0 text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)]/[1.1] text-current"
                        >
                            {item.title}
                        </Heading>
                        <p class="mt-4 max-w-md text-pretty">
                            {item.description}
                        </p>
                    </div>
                    {#if media}
                        <div
                            class="aspect-4/3 w-full overflow-clip rounded-[calc(var(--radius)*1.5)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {@render media(item, i)}
                        </div>
                    {:else if item.image}
                        <img
                            src={item.image}
                            alt={item.alt ?? ''}
                            loading="lazy"
                            class="aspect-4/3 w-full rounded-[calc(var(--radius)*1.5)] object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class="grid aspect-4/3 w-full content-end gap-3 rounded-[calc(var(--radius)*1.5)] bg-current/8 p-6"
                        >
                            {#each [0.9, 0.65, 0.8, 0.45] as width, row (row)}
                                <div
                                    class="h-3 rounded-full bg-current/20"
                                    style:width="{width * 100}%"
                                ></div>
                            {/each}
                        </div>
                    {/if}
                </article>
            </StickyStack.Item>
        {/each}
    </StickyStack.Root>
</section>
