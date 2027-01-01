<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContentPictureFact = { label: string; value: string };

    export type ContentPictureProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        text?: string;
        facts?: ContentPictureFact[];
        link?: { label: string; href: string } | null;
        image?: PictureSource;
        imageAlt?: string;
        caption?: string;
        side?: 'left' | 'right';
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Where the numbers come from',
        title = 'A steel pipe, a float and a very long memory',
        text = 'Below the red boathouse a pipe runs down into the water. Inside it a float rises and falls, shielded from the waves, and a sensor reads its height every ten seconds.\n\nThat is all there is to it. No satellite and no guesswork, just a float that has not missed a tide since it was put in.\n\nWe look after 41 of these, most of them together with the people who moor next to them. When one goes quiet, somebody walks over and knocks on the pipe.',
        facts = [
            { label: 'Gauges', value: '41' },
            { label: 'One reading every', value: '10 s' },
            { label: 'Oldest record', value: '1987' },
        ],
        link = { label: 'Find your harbor', href: '#' },
        image,
        imageAlt = '',
        caption = 'The gauge at the red boathouse',
        side = 'left',
        media,
        class: className,
        ...restProps
    }: ContentPictureProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="content-picture"
    data-side={side}
    {...restProps}
    class={cn(
        'group/picture mx-auto grid max-w-6xl gap-x-16 gap-y-10 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2',
        className,
    )}
>
    <figure
        data-tlxk="content-picture-frame"
        class="relative aspect-[4/5] min-h-0 self-start overflow-clip rounded-[calc(var(--radius)*2.5)] has-[figcaption]:rounded-es-none bg-[oklch(0.88_0_0)] lg:sticky lg:top-12 lg:aspect-auto lg:h-[min(44rem,calc(100svh-6rem))] lg:group-data-[side=right]/picture:order-2 dark:bg-[oklch(0.3_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
    >
        {#if media}
            {@render media()}
        {:else if image}
            <Picture
                src={image}
                alt={imageAlt}
                sizes="(min-width: 72rem) 32.5rem, (min-width: 64rem) 46vw, 100vw"
            />
        {/if}
        {#if caption}
            <figcaption
                class="absolute start-0 bottom-0 max-w-[80%] rounded-se-[calc(var(--radius)*1.5)] bg-background pe-5 pt-3 text-sm text-pretty text-muted-foreground before:absolute before:start-0 before:bottom-full before:size-[calc(var(--radius)*1.5)] before:bg-[radial-gradient(circle_at_100%_0,transparent_calc(var(--radius)*1.5-0.5px),var(--background)_calc(var(--radius)*1.5))] after:absolute after:start-full after:bottom-0 after:size-[calc(var(--radius)*1.5)] after:bg-[radial-gradient(circle_at_100%_0,transparent_calc(var(--radius)*1.5-0.5px),var(--background)_calc(var(--radius)*1.5))] rtl:before:-scale-x-100 rtl:after:-scale-x-100"
            >
                {caption}
            </figcaption>
        {/if}
    </figure>

    <div class="flex flex-col items-start lg:py-12">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        <div
            class="mt-6 grid gap-5 leading-[1.7] text-pretty text-muted-foreground"
        >
            {#each text
                .split(/\n\s*\n/)
                .filter((part) => part.trim()) as paragraph, p (p)}
                <p class="first:text-foreground">{paragraph}</p>
            {/each}
        </div>
        {#if facts.length}
            <dl class="mt-10 grid w-full border-t">
                {#each facts as fact, f (f)}
                    <div
                        class="flex items-baseline justify-between gap-6 border-b py-4"
                    >
                        <dt class="text-muted-foreground">{fact.label}</dt>
                        <dd
                            class="text-end font-heading text-2xl font-semibold tracking-tight tabular-nums"
                        >
                            {fact.value}
                        </dd>
                    </div>
                {/each}
            </dl>
        {/if}
        {#if link}
            <Button href={link.href} class="mt-10">{link.label}</Button>
        {/if}
    </div>
</section>
