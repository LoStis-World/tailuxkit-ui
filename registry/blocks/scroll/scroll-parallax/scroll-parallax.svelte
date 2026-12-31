<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollParallaxImage = {
        src: PictureSource;
        alt: string;
    };

    export type ScrollParallaxProps<
        T extends ScrollParallaxImage = ScrollParallaxImage,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        images?: T[];
        media?: Snippet<[item: T, index: number]>;
    };
</script>

<script
    lang="ts"
    generics="T extends ScrollParallaxImage = ScrollParallaxImage"
>
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Gallery',
        title = 'A year at the workshop',
        description = 'Twelve months of sawdust, test pieces and the odd finished chair.',
        images = [],
        media,
        class: className,
        ...restProps
    }: ScrollParallaxProps<T> = $props();

    const speeds = ['[--speed:-12%]', '[--speed:10%]', '[--speed:-20%]'];

    const tints = [
        'aspect-3/4 bg-foreground/10',
        'aspect-square bg-foreground/16',
        'aspect-4/5 bg-foreground/7',
        'aspect-3/2 bg-foreground/13',
    ];

    const columns = $derived.by(() => {
        const count = images.length > 0 ? images.length : 9;
        const result: number[][] = [[], [], []];

        for (let i = 0; i < count; i++) {
            result[i % 3].push(i);
        }

        return result;
    });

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
    data-tlxk="scroll-parallax"
    {...restProps}
    class={cn(
        'view-track overflow-clip py-20 [--view-edge:cover] sm:py-28',
        className,
    )}
>
    <div class="mx-auto mb-16 max-w-2xl px-4 text-center sm:px-6">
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

    <div class="mx-auto grid max-w-6xl grid-cols-3 gap-2 px-4 sm:gap-6 sm:px-6">
        {#each columns as column, c (c)}
            <div
                class={cn(
                    'flex flex-col gap-2 sm:gap-6 view-steps [--view-steps:view-move] [--move-from:0_calc(var(--speed)*-0.5)] [--move-to:0_calc(var(--speed)*0.5)]',
                    speeds[c],
                )}
            >
                {#each column as index (index)}
                    {const image = $derived(images[index])}
                    {#if image && media}
                        <div
                            class="w-full overflow-clip last:grow last:[&_img]:h-full last:[&_img]:object-cover rounded-[calc(var(--radius)*2)] [&_img]:h-auto [&_img]:w-full [&_picture]:contents"
                        >
                            {@render media(image, index)}
                        </div>
                    {:else if image}
                        <Picture
                            box={1.5}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 22}rem, ${zoom * 31}vw`}
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            class="w-full rounded-[calc(var(--radius)*2)] object-cover last:grow"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'w-full rounded-[calc(var(--radius)*2)] last:grow',
                                tints[index % tints.length],
                            )}
                        ></div>
                    {/if}
                {/each}
            </div>
        {/each}
    </div>
</section>
