<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryStageItem = {
        title: string;
        description?: string;
        href?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type GalleryStageProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        legend?: string;
        items?: GalleryStageItem[];
        action?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'Interiors by season',
        legend = 'Choose a picture',
        items = [
            {
                title: 'Tea room',
                description: 'Low light, dark clay walls, six seats.',
                href: '#tea',
            },
            {
                title: 'Stair hall',
                description: 'One skylight does the work of nine lamps.',
                href: '#stair',
            },
            {
                title: 'Winter kitchen',
                description: 'The stove heats the bench behind it.',
                href: '#kitchen',
            },
            {
                title: 'Print studio',
                description: 'Drying racks that fold into the ceiling.',
                href: '#print',
            },
            {
                title: 'Reading bay',
                description: 'Two meters deep and always taken.',
                href: '#reading',
            },
        ],
        action = 'View project',
        class: className,
        ...restProps
    }: GalleryStageProps = $props();

    const uid = $props.id();

    const scenes = [
        'bg-[oklch(0.28_0_0)] before:inset-x-0 before:bottom-0 before:h-1/3 before:bg-[oklch(0.22_0_0)] after:top-[20%] after:right-[22%] after:aspect-square after:w-[20%] after:rounded-full after:bg-[oklch(0.4_0_0)]',
        'bg-[oklch(0.42_0_0)] before:inset-y-0 before:left-0 before:w-[38%] before:bg-[oklch(0.33_0_0)] after:top-0 after:right-[12%] after:h-[46%] after:w-[26%] after:bg-[oklch(0.52_0_0)]',
        'bg-[oklch(0.24_0_0)] before:bottom-0 before:left-[30%] before:h-[62%] before:w-[40%] before:rounded-t-full before:bg-[oklch(0.35_0_0)]',
        'bg-[oklch(0.46_0_0)] before:inset-x-0 before:top-[24%] before:h-[12%] before:bg-[oklch(0.36_0_0)] after:inset-x-0 after:top-[50%] after:h-[12%] after:bg-[oklch(0.36_0_0)]',
        'bg-[oklch(0.32_0_0)] before:inset-y-[14%] before:right-[14%] before:w-[44%] before:bg-[oklch(0.43_0_0)]',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-stage"
    {...restProps}
    class={cn(
        'relative h-svh max-h-[64rem] min-h-[34rem] overflow-clip bg-[oklch(0.2_0_0)] text-white',
        className,
    )}
>
    <Heading as="h2" class="sr-only">{title}</Heading>
    <fieldset class="contents">
        <legend class="sr-only">{legend}</legend>
        {#each items as item, i (i)}
            <input
                type="radio"
                name="{uid}-picture"
                id="{uid}-{i}"
                checked={i === 0}
                class="peer sr-only"
            />
            <label
                for="{uid}-{i}"
                data-tlxk="gallery-stage-thumb"
                style:--i={i}
                style:--n={items.length}
                class="absolute right-[calc(1rem+(var(--n)-1-var(--i))*(var(--thumb)+0.5rem))] bottom-6 z-10 h-14 w-(--thumb) cursor-pointer overflow-clip rounded-[calc(var(--radius)*0.75)] opacity-60 ring-1 ring-white/30 [--thumb:min(5rem,calc((100vw-2rem)/var(--n)-0.5rem))] hover:opacity-100 motion-safe:transition-opacity motion-safe:duration-250 sm:right-[calc(2rem+(var(--n)-1-var(--i))*(var(--thumb)+0.5rem))] sm:bottom-8 [:checked+&]:opacity-100 [:checked+&]:ring-2 [:checked+&]:ring-white [:focus-visible+&]:outline-2 [:focus-visible+&]:outline-offset-4 [:focus-visible+&]:outline-white"
            >
                {#if item.image}
                    <Picture
                        sizes="8rem"
                        src={item.image}
                        alt=""
                        loading="lazy"
                        class="size-full object-cover"
                    />
                {:else}
                    <span
                        aria-hidden="true"
                        class={cn(
                            'absolute inset-0 before:absolute after:absolute',
                            scenes[i % scenes.length],
                        )}
                    ></span>
                {/if}
                <span class="sr-only">{item.title}</span>
            </label>
            <article
                data-tlxk="gallery-stage-slide"
                class="group/slide invisible absolute inset-0 opacity-0 motion-safe:blur-lg motion-safe:transition-[opacity,visibility,filter] motion-safe:duration-900 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] [:checked+label+&]:visible [:checked+label+&]:opacity-100 motion-safe:[:checked+label+&]:blur-none"
            >
                {#if item.image}
                    <Picture
                        sizes={(_, ratio) => `max(100vw, ${ratio * 100}vh)`}
                        src={item.image}
                        alt={item.alt ?? ''}
                        loading={i === 0 ? undefined : 'lazy'}
                        class="size-full object-cover"
                    />
                {:else}
                    <div
                        aria-hidden="true"
                        class={cn(
                            'absolute inset-0 before:absolute after:absolute',
                            scenes[i % scenes.length],
                        )}
                    ></div>
                {/if}
                <div
                    class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-4 pt-32 pb-28 sm:px-8 lg:pb-8"
                >
                    <Heading as="h3" class="mb-0 text-white">
                        {item.title}
                    </Heading>
                    {#if item.description}
                        <p class="mt-3 max-w-md text-pretty text-white/90">
                            {item.description}
                        </p>
                    {/if}
                    {#if item.href && action}
                        <Button
                            size="lg"
                            href={item.href}
                            class="mt-5 bg-white text-neutral-950 hover:bg-white/85 focus-visible:ring-white/60"
                        >
                            {action}<span class="sr-only">: {item.title}</span>
                        </Button>
                    {/if}
                </div>
            </article>
        {/each}
    </fieldset>
</section>
