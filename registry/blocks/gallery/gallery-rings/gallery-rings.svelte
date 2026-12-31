<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryRingsImage = { src: PictureSource; alt: string };

    export type GalleryRingsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        images?: GalleryRingsImage[];
    };

    const OUTER = 16;
    const INNER = 10;
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Since 2014',
        title = 'Twelve years in small pictures',
        description = 'Contact sheets from every job, biggest and smallest.',
        images = [],
        class: className,
        ...restProps
    }: GalleryRingsProps = $props();

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
        'bg-foreground/19',
    ];

    const tiles = $derived(
        Array.from({ length: OUTER + INNER }, (_, i) => ({
            src: images[i % images.length]?.src,
            alt: images[i]?.alt ?? '',
        })),
    );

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

{#snippet ring(start: number, count: number, className: string)}
    <div
        style:--count={count}
        class={cn(
            'view-steps absolute top-1/2 left-1/2 rounded-full [--view-steps:view-turn]',
            className,
        )}
    >
        {#each tiles.slice(start, start + count) as tile, i (i)}
            <div
                style:--i={i}
                class="absolute inset-0 rotate-[calc(var(--i)*360deg/var(--count))]"
            >
                {#if tile.src}
                    <Picture
                        sizes="12rem"
                        src={tile.src}
                        alt={tile.alt}
                        loading="lazy"
                        class="absolute top-0 left-1/2 aspect-4/5 w-(--tile) -translate-x-1/2 rounded-[calc(var(--radius)*0.75)] object-cover"
                    />
                {:else}
                    <div
                        aria-hidden="true"
                        class={cn(
                            'absolute top-0 left-1/2 aspect-4/5 w-(--tile) -translate-x-1/2 rounded-[calc(var(--radius)*0.75)]',
                            tints[(start + i) % tints.length],
                        )}
                    ></div>
                {/if}
            </div>
        {/each}
    </div>
{/snippet}

<section
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="gallery-rings"
    {...restProps}
    class={cn(
        'view-track relative grid [--view-edge:cover] h-[min(64rem,max(40rem,90vw))] place-items-center overflow-clip [--ring:min(64rem,max(46rem,92vw))]',
        className,
    )}
>
    {@render ring(
        0,
        OUTER,
        'size-(--ring) [--tile:12%] -translate-1/2 rotate-(--turn-to) [--turn-from:-45deg] [--turn-to:45deg]',
    )}
    {@render ring(
        OUTER,
        INNER,
        'size-[calc(var(--ring)*0.66)] [--tile:13%] -translate-1/2 rotate-(--turn-to) [--turn-from:65deg] [--turn-to:-65deg]',
    )}
    <div class="relative max-w-[calc(var(--ring)*0.38)] text-center">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">
                {eyebrow}
            </p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground sm:text-lg">
                {description}
            </p>
        {/if}
    </div>
</section>
