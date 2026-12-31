<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollPanelsItem = {
        title: string;
        description: string;
        image?: PictureSource;
        alt?: string;
    };

    export type ScrollPanelsProps<
        T extends ScrollPanelsItem = ScrollPanelsItem,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: T[];
        media?: Snippet<[item: T, index: number]>;
    };
</script>

<script lang="ts" generics="T extends ScrollPanelsItem = ScrollPanelsItem">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const defaultItems: ScrollPanelsItem[] = [
        {
            title: 'Wedge',
            description:
                'The clay is cut and pressed until no air is left in it. Skip this and the pot cracks in the kiln.',
        },
        {
            title: 'Throw',
            description:
                'Ten minutes on the wheel for a cup, an hour for a jug. Every wall ends up a little different.',
        },
        {
            title: 'Glaze',
            description:
                'One dip, three seconds, no second try. The color only shows after the fire.',
        },
        {
            title: 'Fire',
            description:
                'A day to heat up and a day to cool down. We open the door on Friday, and you are welcome to watch.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'From clay to cup',
        title = 'Four steps, two weeks, one cup',
        description = 'Everything on our shelves goes through the same four hands.',
        items = defaultItems as T[],
        media,
        class: className,
        ...restProps
    }: ScrollPanelsProps<T> = $props();

    const surfaces = [
        'bg-muted text-foreground',
        'bg-primary text-primary-foreground',
        'bg-foreground text-background',
        'bg-card text-card-foreground',
    ];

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
    data-tlxk="scroll-panels"
    {...restProps}
    class={cn(className)}
>
    <div class="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0 max-w-3xl">{title}</Heading>
        {#if description}
            <p class="mt-4 max-w-2xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div
        {@attach scrollFallback}
        style:--count={items.length}
        class="view-track h-[calc(var(--count)*100vh)] motion-reduce:h-auto"
    >
        <ol
            role="list"
            class="sticky top-0 h-dvh overflow-clip motion-reduce:static motion-reduce:h-auto"
        >
            {#each items as item, i (item.title)}
                <li
                    style:--i={i}
                    class={cn(
                        'absolute inset-y-0 right-0 left-[calc(var(--i)*var(--strip))] flex origin-bottom-left gap-[clamp(1rem,4vw,4rem)] p-5 pt-20 [--strip:0.75rem] sm:p-10 sm:pt-24 sm:pl-3 sm:[--strip:3rem] motion-reduce:relative motion-reduce:left-0 motion-reduce:py-16',
                        'motion-safe:not-first:rounded-l-[calc(var(--radius)*2.5)] motion-safe:not-first:shadow-[-24px_0_60px_-30px_oklch(0_0_0/0.5)]',
                        'not-first:view-steps [--view-steps:view-turn,view-move] [--view-from:calc((var(--i)-0.75)/var(--count))] [--view-to:calc(var(--i)/var(--count))] [--turn-from:9deg] [--turn-to:0deg] [--move-from:115%_0] [--move-to:0_0]',
                        surfaces[i % surfaces.length],
                    )}
                >
                    <span
                        aria-hidden="true"
                        class="rotate-180 self-start font-heading font-semibold whitespace-nowrap [writing-mode:vertical-rl] max-sm:hidden"
                    >
                        {item.title}
                    </span>
                    <div
                        class="grid flex-1 content-between gap-8 md:grid-cols-[1fr_1.1fr] md:content-end md:items-end"
                    >
                        <div>
                            <Heading
                                as="h3"
                                class="mb-0 text-[clamp(3rem,1.5rem+7vw,8rem)]/[0.95] tracking-tighter text-current"
                            >
                                {item.title}
                            </Heading>
                            <p class="mt-5 max-w-md text-pretty">
                                {item.description}
                            </p>
                        </div>
                        {#if media}
                            <div
                                class="min-h-0 aspect-4/3 max-h-[45dvh] w-full overflow-clip rounded-[calc(var(--radius)*2)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents md:max-h-[60dvh]"
                            >
                                {@render media(item, i)}
                            </div>
                        {:else if item.image}
                            <Picture
                                box={4 / 3}
                                sizes={(zoom) =>
                                    `(min-width: 48rem) ${zoom * 49}vw, ${zoom * 90}vw`}
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                                class="aspect-4/3 max-h-[45dvh] w-full rounded-[calc(var(--radius)*2)] object-cover md:max-h-[60dvh]"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class="aspect-4/3 max-h-[45dvh] w-full rounded-[calc(var(--radius)*2)] bg-current/12 md:max-h-[60dvh]"
                            ></div>
                        {/if}
                    </div>
                </li>
            {/each}
        </ol>
    </div>
</section>
