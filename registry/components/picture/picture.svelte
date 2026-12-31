<script lang="ts" module>
    import type { HTMLImgAttributes } from 'svelte/elements';
    import { cn, type WithElementRef } from '@/lib/utils.js';

    export type PictureSource =
        | string
        | {
              sources: Record<string, string>;
              img: { src: string; w: number; h: number };
              class?: string;
          };

    export type PictureProps = WithElementRef<
        Omit<HTMLImgAttributes, 'src' | 'sizes'>,
        HTMLImageElement
    > & {
        src?: PictureSource;
        sizes?: string | ((zoom: number, ratio: number) => string);
        box?: number;
    };
</script>

<script lang="ts">
    let {
        ref = $bindable(null),
        src,
        alt = '',
        loading,
        sizes = loading === 'lazy' ? 'auto, 100vw' : '100vw',
        box,
        ...restProps
    }: PictureProps = $props();

    function sizesFor({ w, h }: { w: number; h: number }) {
        if (typeof sizes === 'string') {
            return sizes;
        }

        const ratio = Number((w / h).toFixed(3));

        return sizes(
            box ? Number(Math.max(1, ratio / box).toFixed(3)) : 1,
            ratio,
        );
    }
</script>

{#if typeof src !== 'object'}
    <img
        bind:this={ref}
        data-tlxk="picture"
        {loading}
        sizes={restProps.srcset && typeof sizes === 'string'
            ? sizes
            : undefined}
        {src}
        {alt}
        {...restProps}
    />
{:else}
    {const shown = $derived(sizesFor(src.img))}
    <picture class="contents">
        {#each Object.entries(src.sources) as [format, srcset] (format)}
            <source
                class="hidden"
                type="image/{format}"
                {srcset}
                sizes={shown}
            />
        {/each}
        <img
            bind:this={ref}
            data-tlxk="picture"
            {loading}
            sizes={shown}
            src={src.img.src}
            width={src.img.w}
            height={src.img.h}
            {alt}
            {...restProps}
            class={cn(restProps.class, src.class)}
        />
    </picture>
{/if}
