<script lang="ts" module>
    import type { PictureProps, PictureSource } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DotImageProps = WithElementRef<
        Omit<PictureProps, 'ref'>,
        HTMLSpanElement
    > & {
        src: PictureSource;
        alt: string;
        gap?: number;
        reach?: number;
        invert?: boolean;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Picture } from '@/components/picture';
    import { dots } from './dots.js';

    let {
        ref = $bindable(null),
        src,
        alt,
        gap = 7,
        reach = 90,
        invert = false,
        loading = 'lazy',
        class: className,
        ...restProps
    }: DotImageProps = $props();

    let image = $state<HTMLImageElement | null>(null);
    let ready = $state(false);
</script>

<span
    bind:this={ref}
    data-tlxk="dot-image"
    data-ready={ready ? '' : undefined}
    class={cn('group/dots relative block overflow-clip', className)}
>
    <Picture
        bind:ref={image}
        {loading}
        {...restProps}
        {src}
        {alt}
        class="block size-full object-cover grayscale group-data-ready/dots:opacity-0"
    />
    <canvas
        {@attach (canvas) =>
            image
                ? dots(image, canvas, {
                      gap,
                      reach,
                      invert,
                      onready: (next) => (ready = next),
                  })
                : undefined}
        aria-hidden="true"
        class="absolute inset-0 size-full"
    ></canvas>
</span>
