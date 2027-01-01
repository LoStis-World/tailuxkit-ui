<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContentWrapProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        start?: string;
        end?: string;
        image?: PictureSource;
        imageAlt?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'Everything here moves around the moon',
        start = 'Twice a day the sea climbs up the quay and twice a day it leaves again. Most people notice only when they want to swim and find a meadow of seaweed instead.\n\nThe reason hangs above the harbor. The moon pulls at the water, the water follows, and the earth turns underneath it. What looks like a wave that comes in is really the coast that moves into it.\n\nBecause the moon takes a little longer than a day to come around, high water is late by about fifty minutes. Every day, and always in the same direction.\n\nFishermen knew this long before anybody could explain it. They counted the days since the full moon and went out when the number was right.',
        end = 'The sun joins in as well. It is much larger, but so far away that it pulls less than half as hard. When both stand in one line, the water rises higher than usual.\n\nThe shape of the coast does the rest. In an open bay the sea has room and hardly moves. In a narrow fjord it has nowhere to go but up.\n\nThat is why two harbors an hour apart can live by different clocks, and why we put a gauge in each of them.\n\nThe wind has the last word. It can hold the water back for hours or push it over the edge, and no almanac in the world has a page for that.',
        image,
        imageAlt = '',
        media,
        class: className,
        ...restProps
    }: ContentWrapProps = $props();

    function paragraphs(value: string) {
        return value.split(/\n\s*\n/).filter((part) => part.trim());
    }
</script>

<section
    bind:this={ref}
    data-tlxk="content-wrap"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <Heading
        as="h2"
        class="mx-auto mb-0 max-w-3xl text-center text-4xl sm:text-5xl"
    >
        {title}
    </Heading>

    <div
        class="relative mt-10 leading-[1.7] text-muted-foreground [--round:min(100%,18rem)] sm:mt-16 lg:grid lg:grid-cols-2 lg:[--round:25rem]"
    >
        <div
            data-tlxk="content-wrap-picture"
            class="mx-auto mb-10 aspect-square w-(--round) overflow-clip rounded-full lg:absolute lg:top-8 lg:left-1/2 lg:mb-0 lg:-translate-x-1/2 bg-[oklch(0.88_0_0)] dark:bg-[oklch(0.3_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
        >
            {#if media}
                {@render media()}
            {:else if image}
                <Picture
                    src={image}
                    alt={imageAlt}
                    sizes="(min-width: 64rem) 26rem, 18rem"
                />
            {/if}
        </div>
        <div
            class="hyphens-auto lg:pe-4 lg:text-end lg:before:float-right lg:before:-me-4 lg:before:h-[calc(var(--round)+4rem)] lg:before:w-[calc(var(--round)/2+2rem)] lg:before:[shape-outside:circle(calc(var(--round)/2+1.75rem)_at_100%_50%)]"
        >
            {#each paragraphs(start) as paragraph, p (p)}
                <p class="mb-5 first:text-foreground">{paragraph}</p>
            {/each}
        </div>
        <div
            class="hyphens-auto lg:ps-4 lg:before:float-left lg:before:-ms-4 lg:before:h-[calc(var(--round)+4rem)] lg:before:w-[calc(var(--round)/2+2rem)] lg:before:[shape-outside:circle(calc(var(--round)/2+1.75rem)_at_0%_50%)]"
        >
            {#each paragraphs(end) as paragraph, p (p)}
                <p class="mb-5">{paragraph}</p>
            {/each}
        </div>
    </div>
</section>
