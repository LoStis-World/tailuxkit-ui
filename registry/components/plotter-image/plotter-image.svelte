<script lang="ts" module>
    import type { HTMLImgAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PlotterImageProps = WithElementRef<
        HTMLImgAttributes,
        HTMLSpanElement
    > & {
        src: string;
        alt: string;
        gap?: number;
        photo?: boolean;
        track?: Element | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { plotter } from './plotter.js';

    let {
        ref = $bindable(null),
        src,
        alt,
        gap = 7,
        photo = true,
        track = null,
        loading = 'lazy',
        class: className,
        ...restProps
    }: PlotterImageProps = $props();

    let image = $state<HTMLImageElement | null>(null);
</script>

<span
    bind:this={ref}
    data-tlxk="plotter-image"
    class={cn('relative block overflow-clip', className)}
>
    <img
        bind:this={image}
        {loading}
        {...restProps}
        {src}
        {alt}
        class="block size-full object-cover print:opacity-100!"
    />
    <canvas
        {@attach (canvas) =>
            image ? plotter(image, canvas, { gap, photo, track }) : undefined}
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 size-full print:hidden"
    ></canvas>
</span>
