<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryCursorSlide = {
        title: string;
        detail?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type GalleryCursorProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        slides?: GalleryCursorSlide[];
        previousLabel?: string;
        nextLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import {
        InteractiveCursor,
        type ActiveDataValue,
    } from '@/components/interactive-cursor';
    import { Picture } from '@/components/picture';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        title = 'The observatory, room by room',
        slides = [
            { title: 'The dome', detail: 'Opens to the north' },
            { title: 'The stair', detail: '112 steps, no lift' },
            { title: 'The plate room', detail: 'Glass negatives from 1931' },
            { title: 'The desk', detail: 'In use every clear night' },
        ],
        previousLabel = 'Previous picture',
        nextLabel = 'Next picture',
        class: className,
        ...restProps
    }: GalleryCursorProps = $props();

    const shades = [10, 18, 6, 14, 22];

    let index = $state(0);
    let active = $state<ActiveDataValue>({
        activeDataName: '',
        activeDataElement: null,
    });

    const sides = $derived([
        { name: 'previous', label: previousLabel, step: -1 },
        { name: 'next', label: nextLabel, step: 1 },
    ]);
</script>

{#snippet arrow(className: string)}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class={className}
    >
        <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="gallery-cursor"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <Heading as="h2" class="mb-10">{title}</Heading>

    <div
        role="group"
        aria-roledescription="carousel"
        aria-label={title}
        data-interactive-cursor-area={uid}
        class="relative min-h-0 aspect-4/3 overflow-hidden rounded-[calc(var(--radius)*2.5)] sm:aspect-video"
    >
        {#each slides as slide, i (i)}
            <div
                data-tlxk="gallery-cursor-slide"
                data-active={i === index ? '' : undefined}
                aria-hidden={i !== index}
                style:--shade="{shades[i % shades.length]}%"
                class="absolute inset-0 scale-105 bg-[color-mix(in_oklab,var(--foreground)_var(--shade),var(--background))] opacity-0 data-active:scale-100 data-active:opacity-100 motion-safe:transition-[opacity,scale] motion-safe:duration-1000 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.22,1,0.36,1))]"
            >
                {#if slide.image}
                    <Picture
                        box={4 / 3}
                        sizes={(zoom) =>
                            `(min-width: 80rem) ${zoom * 77}rem, ${zoom * 96}vw`}
                        src={slide.image}
                        alt={slide.alt ?? ''}
                        loading="lazy"
                        class="size-full object-cover"
                    />
                {/if}
            </div>
        {/each}
        {#each sides as side (side.name)}
            <button
                type="button"
                aria-label={side.label}
                data-interactive-cursor={side.name}
                onclick={() =>
                    (index =
                        (index + side.step + slides.length) % slides.length)}
                class="group/side absolute inset-y-0 flex w-1/2 items-end p-4 outline-none first-of-type:left-0 last-of-type:right-0 last-of-type:justify-end"
            >
                <span
                    data-tlxk="gallery-cursor-hint"
                    class="grid size-12 place-items-center rounded-full bg-background text-foreground ring-ring/50 group-first-of-type/side:rotate-180 group-focus-visible/side:opacity-100 group-focus-visible/side:ring-[3px] motion-safe:transition-opacity lg:motion-safe:pointer-fine:opacity-0 lg:motion-safe:pointer-fine:group-focus-visible/side:opacity-100"
                >
                    {@render arrow('size-5')}
                </span>
            </button>
        {/each}
    </div>

    <div
        aria-live="polite"
        aria-atomic="true"
        class="mt-5 flex items-baseline justify-between gap-6"
    >
        <p>
            <span class="leading-snug font-medium">{slides[index]?.title}</span>
            {#if slides[index]?.detail}
                <span class="mt-0.5 block text-muted-foreground">
                    {slides[index].detail}
                </span>
            {/if}
        </p>
        <p class="text-muted-foreground tabular-nums">
            {index + 1} / {slides.length}
        </p>
    </div>

    <InteractiveCursor
        area={uid}
        defaultSize={96}
        duration={300}
        easing="cubic-bezier(0.16, 1, 0.3, 1)"
        hideNativeCursor
        bind:activeDataValue={active}
    >
        <span
            data-side={active.activeDataName}
            class="group/arrow grid size-full place-items-center rounded-full bg-background text-foreground shadow-xl"
        >
            {@render arrow(
                'size-9 group-data-[side=previous]/arrow:-rotate-180 motion-safe:transition-[rotate] motion-safe:duration-500 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.22,1,0.36,1))]',
            )}
        </span>
    </InteractiveCursor>
</section>
