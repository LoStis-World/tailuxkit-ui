<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LoomPicture = { src: string; alt: string };

    export type LoomImageProps = WithElementRef<
        Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
        HTMLDivElement
    > & {
        images: LoomPicture[];
        index?: number;
        thread?: number;
        duration?: number;
    };
</script>

<script lang="ts">
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { loom } from './loom.js';

    let {
        ref = $bindable(null),
        images,
        index = 0,
        thread = 5,
        duration = 1500,
        class: className,
        ...restProps
    }: LoomImageProps = $props();

    const pictures = $state<(HTMLImageElement | null)[]>([]);
</script>

<div
    bind:this={ref}
    data-tlxk="loom-image"
    {...restProps}
    class={cn('relative overflow-clip', className)}
>
    {#each images as image, i (i)}
        <img
            bind:this={pictures[i]}
            src={image.src}
            alt={i === index ? image.alt : ''}
            loading="lazy"
            class={cn(
                'absolute inset-0 size-full object-cover',
                i !== index && 'opacity-0',
            )}
        />
    {/each}
    <canvas
        {@attach (canvas) => {
            const cloth = loom(canvas, { thread, duration });

            $effect(() => {
                const picture = pictures[index];

                if (!picture) {
                    return;
                }

                const show = () => cloth.show(picture);

                show();

                return on(picture, 'load', show);
            });

            return cloth.destroy;
        }}
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 size-full"
    ></canvas>
</div>
