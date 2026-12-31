<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollStackItem = {
        label?: string;
        title: string;
        description: string;
        image?: PictureSource;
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
    import { Picture } from '@/components/picture';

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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto mb-16 max-w-2xl text-center">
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
                        <p class="mb-5 font-medium">{item.label}</p>
                        <Heading as="h3" class="mb-0 text-current">
                            {item.title}
                        </Heading>
                        <p class="mt-4 max-w-md text-pretty">
                            {item.description}
                        </p>
                    </div>
                    {#if media}
                        <div
                            class="min-h-0 aspect-4/3 w-full overflow-clip rounded-[calc(var(--radius)*2)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {@render media(item, i)}
                        </div>
                    {:else if item.image}
                        <Picture
                            box={4 / 3}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 32.5}rem, (min-width: 48rem) ${zoom * 45}vw, ${zoom * 79}vw`}
                            src={item.image}
                            alt={item.alt ?? ''}
                            loading="lazy"
                            class="aspect-4/3 w-full rounded-[calc(var(--radius)*2)] object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class="aspect-4/3 w-full rounded-[calc(var(--radius)*2)] bg-current/12"
                        ></div>
                    {/if}
                </article>
            </StickyStack.Item>
        {/each}
    </StickyStack.Root>
</section>
