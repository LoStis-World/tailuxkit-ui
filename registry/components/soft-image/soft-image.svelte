<script lang="ts" module>
    import type { PictureProps } from '@/components/picture';
    import type { WithElementRef } from '@/lib/utils.js';

    export type SoftImageProps = WithElementRef<
        Omit<PictureProps, 'ref'>,
        HTMLSpanElement
    > & {
        alt: string;
        color?: string;
        preview?: string;
        effect?: 'fade' | 'focus' | 'wipe';
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Picture } from '@/components/picture';
    import { whenLoaded } from './when-loaded.js';

    let {
        ref = $bindable(null),
        src,
        srcset,
        alt,
        color,
        preview,
        effect = 'fade',
        loading = 'lazy',
        class: className,
        ...restProps
    }: SoftImageProps = $props();

    let waiting = $state(false);
</script>

<span
    bind:this={ref}
    data-tlxk="soft-image"
    data-effect={effect}
    data-loading={waiting || !(src || srcset) || undefined}
    style:background-color={color}
    style:background-image={preview &&
        `url("${preview.replace(/["\\\n]/g, encodeURIComponent)}")`}
    class={cn(
        'group/soft-image relative block overflow-clip bg-muted bg-cover bg-center',
        'after:pointer-events-none after:absolute after:-inset-4 after:[background-image:inherit] after:bg-inherit after:bg-cover after:bg-center after:opacity-0 after:blur-md after:transition-opacity after:duration-(--soft-duration,700ms) after:ease-out',
        'data-loading:after:opacity-100 data-loading:after:transition-none',
        'data-[effect=wipe]:after:opacity-100 data-[effect=wipe]:after:transition-[clip-path] data-[effect=wipe]:after:ease-in-out data-[effect=wipe]:data-loading:after:[clip-path:inset(0)] data-[effect=wipe]:not-data-loading:after:[clip-path:inset(0_0_0_100%)] motion-reduce:data-[effect=wipe]:after:transition-none',
        className,
    )}
>
    <Picture
        {@attach (image: HTMLImageElement) =>
            whenLoaded(
                image,
                Boolean(src || srcset),
                (value) => (waiting = value),
            )}
        {loading}
        {...restProps}
        {src}
        {srcset}
        {alt}
        class="block size-full object-cover transition-[filter,scale] duration-(--soft-duration,700ms) ease-out group-data-[effect=focus]/soft-image:group-data-loading/soft-image:scale-105 group-data-[effect=focus]/soft-image:group-data-loading/soft-image:blur-lg group-data-loading/soft-image:transition-none motion-reduce:scale-none motion-reduce:blur-none motion-reduce:transition-none"
    />
</span>
