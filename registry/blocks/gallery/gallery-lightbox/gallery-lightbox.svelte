<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryLightboxImage = {
        src: PictureSource;
        alt: string;
        caption?: string;
        full?: PictureSource;
    };

    export type GalleryLightboxProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        openLabel?: string;
        closeLabel?: string;
        images?: GalleryLightboxImage[];
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Opening week',
        title = 'Seven days of fresh bread',
        description = 'Tap a picture to see it large. Press Escape or tap outside to close it again.',
        openLabel = 'Open picture',
        closeLabel = 'Close',
        images = [],
        class: className,
        ...restProps
    }: GalleryLightboxProps = $props();

    const uid = $props.id();

    const placeholders = [
        'First loaves',
        'Queue at seven',
        'Sourdough starter',
        'Cinnamon buns',
        'The team',
        'Sold out',
        'Closing time',
        'Day two',
    ];
    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
    ];

    const slides = $derived(
        images.length
            ? images.map((image) => ({
                  image,
                  caption: image.caption ?? image.alt,
              }))
            : placeholders.map((caption) => ({ image: undefined, caption })),
    );

    const zoomFromThumb: Attachment<HTMLElement> = (popover) => {
        const thumb = popover.previousElementSibling as HTMLElement;
        const easing = 'cubic-bezier(0.3, 0, 0.1, 1)';
        let animation: Animation | undefined;

        if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return;
        }

        function picture() {
            return popover.querySelector<HTMLElement>(
                '[data-tlxk="gallery-lightbox-picture"]',
            );
        }

        function thumbFrame(large: HTMLElement): Keyframe | undefined {
            const from = thumb.getBoundingClientRect();
            const box = large.getBoundingClientRect();

            if (!box.height || from.bottom < 0 || from.top > innerHeight) {
                return;
            }

            const small = thumb.querySelector('img');
            const ratio = small?.naturalWidth
                ? small.naturalWidth / small.naturalHeight
                : box.width / box.height;
            const width = Math.min(box.width, box.height * ratio);
            const scale = Math.max(
                from.width / width,
                from.height / (width / ratio),
            );
            const x = from.left + from.width / 2 - box.left - box.width / 2;
            const y = from.top + from.height / 2 - box.top - box.height / 2;
            const radius = parseFloat(getComputedStyle(thumb).borderRadius);

            return {
                transform: `translate(${x}px, ${y}px) scale(${scale})`,
                clipPath: `inset(${(box.height - from.height / scale) / 2}px ${(box.width - from.width / scale) / 2}px round ${(radius || 0) / scale}px)`,
            };
        }

        function grow() {
            const large = picture();
            const small = thumb.querySelector('img');

            if (!large) {
                return;
            }

            animation?.cancel();
            animation = undefined;

            if (small?.naturalWidth) {
                large.style.aspectRatio = `${small.naturalWidth} / ${small.naturalHeight}`;
                large.style.background = `url("${small.currentSrc}") center / contain no-repeat`;
                (large as HTMLImageElement).decode().then(
                    () => (large.style.background = ''),
                    () => {},
                );
            }

            const frame = thumbFrame(large);

            if (frame) {
                thumb.style.opacity = '0';
                animation = large.animate(
                    [
                        frame,
                        { transform: 'none', clipPath: 'inset(0px round 0px)' },
                    ],
                    { duration: 380, easing, fill: 'both' },
                );
            }
        }

        function shrink() {
            const large = picture();
            const running = animation?.playState === 'running';
            const frame = large && !running ? thumbFrame(large) : undefined;

            if (running) {
                animation?.reverse();
            } else {
                animation?.cancel();
                animation =
                    frame &&
                    large?.animate(
                        [
                            {
                                transform: 'none',
                                clipPath: 'inset(0px round 0px)',
                            },
                            frame,
                        ],
                        { duration: 300, easing, fill: 'both' },
                    );
            }

            popover.toggleAttribute('data-zoom', Boolean(animation));

            if (animation) {
                animation.finished.then(
                    () => (thumb.style.opacity = ''),
                    () => {},
                );
            } else {
                thumb.style.opacity = '';
            }
        }

        const stop = on(popover, 'beforetoggle', ({ newState }) => {
            if (newState === 'open') {
                popover.toggleAttribute('data-zoom', true);
                requestAnimationFrame(grow);
            } else {
                shrink();
            }
        });

        return () => {
            stop();
            animation?.cancel();
            thumb.style.opacity = '';
        };
    };
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-lightbox"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10 max-w-2xl">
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
    <ul role="list" class="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
        {#each slides as slide, i (i)}
            <li>
                <button
                    type="button"
                    popovertarget="{uid}-{i}"
                    data-tlxk="gallery-lightbox-thumb"
                    class="group block w-full cursor-zoom-in overflow-clip rounded-[calc(var(--radius)*2)] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {#if slide.image}
                        <Picture
                            box={1}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 16.75}rem, (min-width: 48rem) ${zoom * 23}vw, ${zoom * 45}vw`}
                            src={slide.image.src}
                            alt=""
                            loading="lazy"
                            class="aspect-square w-full object-cover transition-[scale] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-104 motion-reduce:transition-none"
                        />
                    {:else}
                        <span
                            aria-hidden="true"
                            class={cn(
                                'block aspect-square w-full',
                                tints[i % tints.length],
                            )}
                        ></span>
                    {/if}
                    <span class="sr-only">{openLabel}: {slide.caption}</span>
                </button>
                <div
                    id="{uid}-{i}"
                    popover
                    {@attach zoomFromThumb}
                    data-tlxk="gallery-lightbox-popover"
                    class="group/zoom m-auto w-[min(92vw,64rem)] overflow-visible border-0 bg-transparent p-0 text-white not-data-zoom:not-open:scale-96 not-data-zoom:not-open:opacity-0 backdrop:bg-black/85 not-open:backdrop:opacity-0 motion-safe:transition-[opacity,scale,overlay,display] motion-safe:transition-discrete motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:open:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:backdrop:transition-[opacity,overlay,display] motion-safe:backdrop:transition-discrete motion-safe:backdrop:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:data-zoom:duration-500 motion-safe:data-zoom:backdrop:duration-500 not-data-zoom:starting:open:scale-96 not-data-zoom:starting:open:opacity-0 starting:open:backdrop:opacity-0"
                >
                    <figure>
                        {#if slide.image}
                            <Picture
                                sizes={(_, ratio) =>
                                    `min(92vw, ${ratio * 80}vh)`}
                                src={slide.image.full ?? slide.image.src}
                                alt={slide.image.alt}
                                loading="lazy"
                                data-tlxk="gallery-lightbox-picture"
                                class="max-h-[80vh] w-full rounded-[calc(var(--radius)*2)] object-contain"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                data-tlxk="gallery-lightbox-picture"
                                class="aspect-16/10 w-full rounded-[calc(var(--radius)*2)] bg-neutral-700"
                            ></div>
                        {/if}
                        <figcaption
                            class="mt-4 flex items-center justify-between gap-4 motion-safe:group-data-zoom/zoom:transition-opacity motion-safe:group-data-zoom/zoom:duration-200 group-data-zoom/zoom:group-not-open/zoom:opacity-0 group-data-zoom/zoom:starting:opacity-0"
                        >
                            <span>{slide.caption}</span>
                            <Button
                                size="lg"
                                type="button"
                                popovertarget="{uid}-{i}"
                                popovertargetaction="hide"
                                class="bg-white text-neutral-900 hover:bg-white/90 focus-visible:ring-white/60"
                            >
                                {closeLabel}
                            </Button>
                        </figcaption>
                    </figure>
                </div>
            </li>
        {/each}
    </ul>
</section>
