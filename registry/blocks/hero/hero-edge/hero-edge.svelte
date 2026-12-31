<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroEdgeLink = { label: string; href: string };

    export type HeroEdgeSlide = {
        label: string;
        title: string;
        description?: string;
        link?: HeroEdgeLink;
    };

    export type HeroEdgeProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        slides?: HeroEdgeSlide[];
        value?: number;
        media?: Snippet<[HeroEdgeSlide, number]>;
        nextLabel?: string;
        prevLabel?: string;
    };
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    const shades = ['bg-neutral-600', 'bg-neutral-500', 'bg-neutral-700'];

    let {
        ref = $bindable(null),
        slides = [
            {
                label: 'Harbor',
                title: 'Leave the harbor at six',
                description:
                    'Three hours along the coast in a wooden boat, with coffee on board and room for eight.',
                link: { label: 'Book the morning trip', href: '#' },
            },
            {
                label: 'Islands',
                title: 'Lunch on an empty island',
                description:
                    'We drop anchor where the water is calm. You swim, we light the fire and cook what came up in the net.',
                link: { label: 'Book the day trip', href: '#' },
            },
            {
                label: 'Fjord',
                title: 'Row home on still water',
                description:
                    'The engine stays off for the last mile. In summer it is light enough to read until eleven.',
                link: { label: 'Book the evening trip', href: '#' },
            },
        ],
        value = $bindable(0),
        media,
        nextLabel = 'Next slide',
        prevLabel = 'Previous slide',
        class: className,
        ...restProps
    }: HeroEdgeProps = $props();

    let stage = $state<HTMLElement | null>(null);
    let leaving = $state<number | null>(null);
    let backwards = $state(false);
    let moved = $state(false);
    let queued: number | null = null;
    let startX: number | null = null;

    async function go(target: number, back = target < value) {
        const next = (target + slides.length) % slides.length;

        if (leaving !== null) {
            queued = next;

            return;
        }

        if (next === value) {
            return;
        }

        backwards = back;
        leaving = value;
        value = next;
        moved = true;
        await tick();
        await Promise.allSettled(
            (stage?.getAnimations({ subtree: true }) ?? [])
                .filter(
                    (animation) =>
                        animation instanceof CSSAnimation &&
                        animation.animationName.startsWith('hero-edge'),
                )
                .map((animation) => animation.finished),
        );
        leaving = null;

        if (queued !== null) {
            const wanted = queued;
            queued = null;
            go(wanted);
        }
    }

    function release(event: PointerEvent) {
        const distance = startX === null ? 0 : event.clientX - startX;
        startX = null;

        if (Math.abs(distance) > 48) {
            go(value + (distance < 0 ? 1 : -1), distance > 0);
        }
    }
</script>

{#snippet copy(slide: HeroEdgeSlide, outline: boolean)}
    <div class="mx-auto w-full max-w-7xl self-end px-4 pb-36 sm:px-6 sm:pb-40">
        <div
            class={cn(
                'max-w-3xl motion-safe:[animation-duration:calc(800ms*var(--motion-tempo,1))] motion-safe:[animation-timing-function:var(--motion-ease,cubic-bezier(0.4,0.1,0.15,1))] motion-safe:[animation-fill-mode:both]',
                outline
                    ? 'motion-safe:[animation-name:hero-edge-write]'
                    : 'motion-safe:group-data-[state=leaving]/slide:[animation-name:hero-edge-erase]',
            )}
        >
            <Heading
                display
                as="h1"
                class={cn(
                    'mb-0 max-w-[12ch] text-current',
                    outline &&
                        '[-webkit-text-fill-color:transparent] [-webkit-text-stroke:max(1px,0.018em)_currentColor]',
                )}
            >
                {slide.title}
            </Heading>
            <div class={cn('mt-6 max-w-md', outline && 'invisible')}>
                {#if slide.description}
                    <p class="text-pretty text-white/85">{slide.description}</p>
                {/if}
                {#if slide.link}
                    <Button size="lg" href={slide.link.href} class="mt-8">
                        {slide.link.label}
                    </Button>
                {/if}
            </div>
        </div>
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="hero-edge"
    aria-roledescription="carousel"
    aria-label="Highlights"
    {...restProps}
    class={cn(
        'relative isolate grid min-h-svh overflow-clip bg-neutral-800 text-white',
        className,
    )}
>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <div
        bind:this={stage}
        data-back={backwards || undefined}
        onpointerdown={(event) =>
            (startX = event.pointerType === 'mouse' ? null : event.clientX)}
        onpointerup={release}
        onpointercancel={() => (startX = null)}
        class="grid touch-pan-y [--edge-drift:-8%] [--edge-end:inset(0_0_0_100%)] [--edge-start:inset(0_100%_0_0)] data-back:[--edge-drift:8%] data-back:[--edge-end:inset(0_100%_0_0)] data-back:[--edge-start:inset(0_0_0_100%)]"
    >
        {#each slides as slide, i (i)}
            {const active = $derived(i === value)}
            <div
                role="group"
                aria-roledescription="slide"
                aria-label={slide.label}
                inert={!active}
                data-state={active
                    ? 'active'
                    : i === leaving
                      ? 'leaving'
                      : 'idle'}
                data-moving={leaving !== null || undefined}
                class="group/slide relative col-start-1 row-start-1 grid data-[state=active]:z-1 data-[state=idle]:invisible"
            >
                {#if active && leaving !== null}
                    <div
                        aria-hidden="true"
                        class="col-start-1 row-start-1 grid motion-reduce:hidden"
                    >
                        {@render copy(slide, true)}
                    </div>
                {/if}
                <div
                    class="relative col-start-1 row-start-1 grid overflow-clip motion-safe:group-data-moving/slide:group-data-[state=active]/slide:animate-[hero-edge-write_calc(1150ms*var(--motion-tempo,1))_calc(420ms*var(--motion-tempo,1))_var(--motion-ease,cubic-bezier(0.4,0.1,0.15,1))_both]"
                >
                    <div
                        class="absolute inset-0 after:absolute after:inset-0 after:bg-linear-to-t after:from-black/75 after:via-black/25 after:to-black/10 motion-safe:group-data-moving/slide:group-data-[state=active]/slide:animate-[hero-edge-drift_calc(1400ms*var(--motion-tempo,1))_calc(420ms*var(--motion-tempo,1))_var(--motion-ease,cubic-bezier(0.4,0.1,0.15,1))_both] [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover"
                    >
                        {#if media}
                            {@render media(slide, i)}
                        {:else}
                            <div class={cn('size-full', shades[i % 3])}></div>
                        {/if}
                    </div>
                    <div class="relative grid">
                        {@render copy(slide, false)}
                    </div>
                </div>
            </div>
        {/each}
    </div>

    {#if slides.length > 1}
        <div class="absolute inset-x-0 bottom-0 z-2">
            <div
                class="mx-auto flex max-w-7xl items-center gap-6 px-4 pb-6 sm:px-6 sm:pb-8"
            >
                <ul role="list" class="flex min-w-0 flex-1 gap-3 sm:gap-6">
                    {#each slides as slide, i (i)}
                        <li class="min-w-0 flex-1">
                            <button
                                type="button"
                                aria-current={i === value}
                                onclick={() => go(i)}
                                class="relative w-full cursor-pointer truncate rounded-sm py-4 text-start text-sm font-medium text-white/75 transition-colors outline-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-white/35 after:absolute after:inset-x-0 after:top-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-white after:transition-transform after:duration-[calc(900ms*var(--motion-tempo,1))] after:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/60 aria-current:text-white aria-current:after:scale-x-100 motion-reduce:after:transition-none"
                            >
                                {slide.label}
                            </button>
                        </li>
                    {/each}
                </ul>
                <div class="flex gap-2">
                    {#each [{ label: prevLabel, by: -1, path: 'm15 6-6 6 6 6' }, { label: nextLabel, by: 1, path: 'm9 6 6 6-6 6' }] as arrow (arrow.by)}
                        <Button
                            size="icon-lg"
                            variant="outline"
                            aria-label={arrow.label}
                            onclick={() => go(value + arrow.by, arrow.by < 0)}
                            class="rounded-full border-white/40 bg-black/20 text-white hover:bg-white hover:text-black dark:border-white/40 dark:bg-black/20 dark:hover:bg-white"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.75"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d={arrow.path} />
                            </svg>
                        </Button>
                    {/each}
                </div>
            </div>
        </div>
    {/if}

    <p aria-live="polite" class="sr-only">
        {moved ? slides[value]?.title : ''}
    </p>
</section>
