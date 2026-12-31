<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollHorizontalItem = {
        title: string;
        description: string;
        meta?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type ScrollHorizontalProps<
        T extends ScrollHorizontalItem = ScrollHorizontalItem,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: T[];
        media?: Snippet<[item: T, index: number]>;
        tilt?: boolean;
    };
</script>

<script
    lang="ts"
    generics="T extends ScrollHorizontalItem = ScrollHorizontalItem"
>
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const defaultItems: ScrollHorizontalItem[] = [
        {
            title: 'Harbor House',
            description:
                'A ferry terminal turned into a library with a reading room above the water.',
            meta: 'Rotterdam · 2025',
        },
        {
            title: 'Fjell Cabins',
            description:
                'Six timber cabins on stilts, reached by a single path through the birch wood.',
            meta: 'Bergen · 2024',
        },
        {
            title: 'Calle Nueve',
            description:
                'A corner bakery with a counter that runs from the street into the kitchen.',
            meta: 'Valencia · 2024',
        },
        {
            title: 'Atelier Nord',
            description: 'Studios for six painters under one long north light.',
            meta: 'Aarhus · 2023',
        },
        {
            title: 'The Long Room',
            description:
                'A school hall that doubles as a concert space on weekends.',
            meta: 'Leeds · 2023',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'Selected work',
        title = 'Buildings people stay in',
        description = 'Keep scrolling to walk through five projects from the last three years.',
        items = defaultItems as T[],
        media,
        tilt = false,
        class: className,
        ...restProps
    }: ScrollHorizontalProps<T> = $props();

    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];

    function scrollFallback(node: HTMLElement) {
        if (CSS.supports('animation-timeline', 'view()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/view-progress.js').then(({ viewProgress }) => {
            if (!cancelled) {
                stop = viewProgress(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    }
</script>

<section
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="scroll-horizontal"
    data-tilt={tilt || undefined}
    style:--items={items.length}
    {...restProps}
    class={cn(
        'group/horizontal view-track relative h-[calc(100vh+var(--items)*55vh)] motion-reduce:h-auto',
        className,
    )}
>
    <div
        class="@container sticky top-0 flex h-dvh items-center overflow-clip motion-reduce:static motion-reduce:h-auto motion-reduce:overflow-x-auto motion-reduce:py-16"
    >
        <ol
            role="list"
            class="flex w-max items-stretch gap-6 px-4 view-steps [--view-steps:view-move] [--move-from:0_0] [--move-to:min(0px,100cqw_-_100%)_0] sm:gap-8 sm:px-6 lg:px-[max(1.5rem,calc((100cqw_-_72rem)/2))]"
        >
            <li
                class="flex w-[min(80cqw,24rem)] shrink-0 flex-col justify-center pr-4"
            >
                {#if eyebrow}
                    <p class="mb-4 text-sm font-medium text-primary">
                        {eyebrow}
                    </p>
                {/if}
                <Heading as="h2" class="mb-0">{title}</Heading>
                {#if description}
                    <p class="mt-4 text-pretty text-muted-foreground">
                        {description}
                    </p>
                {/if}
            </li>
            {#each items as item, i (item.title)}
                <li
                    style:--i={i}
                    class="w-[min(80cqw,28rem)] shrink-0 group-data-tilt/horizontal:view-steps [--at:calc((var(--i)+1.5)/(var(--items)+1))] [--view-steps:view-transform] [--view-from:calc(var(--at)-0.4)] [--view-to:calc(var(--at)+0.4)] [--transform-from:perspective(1200px)_rotateY(-28deg)] [--transform-to:perspective(1200px)_rotateY(28deg)]"
                >
                    <article
                        class="flex h-full flex-col overflow-clip rounded-[calc(var(--radius)*2.5)] bg-muted"
                    >
                        {#if media}
                            <div
                                class="min-h-0 aspect-4/3 w-full overflow-clip [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                            >
                                {@render media(item, i)}
                            </div>
                        {:else if item.image}
                            <Picture
                                box={4 / 3}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 28}rem, (min-width: 64rem) ${zoom * 44}vw, (min-width: 48rem) ${zoom * 59}vw, ${zoom * 80}vw`}
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                                class="aspect-4/3 w-full object-cover"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class={cn(
                                    'relative aspect-4/3 w-full',
                                    tints[i % tints.length],
                                )}
                            ></div>
                        {/if}
                        <div class="flex flex-1 flex-col gap-2 p-6 sm:p-8">
                            {#if item.meta}
                                <p
                                    class="text-sm font-medium text-[var(--primary-text,var(--primary))]"
                                >
                                    {item.meta}
                                </p>
                            {/if}
                            <Heading as="h3" class="mb-0 text-2xl/snug">
                                {item.title}
                            </Heading>
                            <p class="text-pretty text-muted-foreground">
                                {item.description}
                            </p>
                        </div>
                    </article>
                </li>
            {/each}
        </ol>
    </div>
</section>
