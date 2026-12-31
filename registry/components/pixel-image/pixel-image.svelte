<script lang="ts" module>
    import type { PictureProps, PictureSource } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PixelImageProps = WithElementRef<
        Omit<PictureProps, 'ref'>,
        HTMLSpanElement
    > & {
        src: PictureSource;
        alt: string;
        columns?: number;
        duration?: number;
        trigger?: 'enter' | 'scroll';
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Picture } from '@/components/picture';
    import { pixels } from './pixels.js';

    let {
        ref = $bindable(null),
        src,
        alt,
        columns = 10,
        duration = 1400,
        trigger = 'enter',
        loading = 'lazy',
        class: className,
        ...restProps
    }: PixelImageProps = $props();

    let image = $state<HTMLImageElement | null>(null);
</script>

<span
    bind:this={ref}
    data-tlxk="pixel-image"
    class={cn('relative block overflow-clip', className)}
>
    <Picture
        bind:ref={image}
        {loading}
        {...restProps}
        {src}
        {alt}
        class="block size-full object-cover"
    />
    <canvas
        {@attach (canvas) =>
            image
                ? pixels(image, canvas, { columns, duration, trigger })
                : undefined}
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 size-full"
    ></canvas>
</span>
