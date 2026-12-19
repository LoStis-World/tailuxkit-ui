<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollSwapItem = {
        title: string;
        category?: string;
        href?: string;
        image?: string;
        alt?: string;
    };

    export type ScrollSwapProps<T extends ScrollSwapItem = ScrollSwapItem> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            items?: T[];
            action?: string;
            nextLabel?: string;
            media?: Snippet<[item: T, index: number]>;
        };

    const SCENES = [
        'bg-[oklch(0.27_0_0)] before:inset-x-0 before:bottom-0 before:h-[38%] before:bg-[oklch(0.35_0_0)] after:right-[18%] after:bottom-[38%] after:h-[34%] after:w-[30%] after:bg-[oklch(0.43_0_0)]',
        'bg-[oklch(0.44_0_0)] before:inset-x-0 before:bottom-0 before:h-[30%] before:bg-[oklch(0.3_0_0)] after:top-[16%] after:left-[16%] after:aspect-square after:w-[26%] after:rounded-full after:bg-[oklch(0.54_0_0)]',
        'bg-[oklch(0.22_0_0)] before:inset-y-0 before:left-[12%] before:w-[22%] before:bg-[oklch(0.27_0_0)] after:inset-y-0 after:left-[46%] after:w-[34%] after:bg-[oklch(0.31_0_0)]',
        'bg-[oklch(0.47_0_0)] before:bottom-0 before:left-[10%] before:h-[58%] before:w-[44%] before:rounded-t-full before:bg-[oklch(0.28_0_0)] after:inset-x-0 after:bottom-0 after:h-[18%] after:bg-[oklch(0.22_0_0)]',
    ];
</script>

<script lang="ts" generics="T extends ScrollSwapItem = ScrollSwapItem">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        items = [
            {
                title: 'House on the slope',
                category: 'Family home, 2026',
                href: '#house',
            },
            {
                title: 'Ferry terminal',
                category: 'Public building, 2025',
                href: '#ferry',
            },
            {
                title: 'School in the orchard',
                category: 'Education, 2024',
                href: '#school',
            },
            {
                title: 'Boat shed no. 4',
                category: 'Conversion, 2023',
                href: '#shed',
            },
        ] as T[],
        action = 'View project',
        nextLabel = 'Next',
        media,
        class: className,
        ...restProps
    }: ScrollSwapProps<T> = $props();

    const wipe =
        'motion-safe:absolute motion-safe:inset-0 motion-safe:[--swap:clamp(0,calc((var(--view-progress)*(var(--n)-1)-var(--i)+0.8)/0.6),1)] motion-safe:[clip-path:polygon(0_calc((1-var(--swap))*(100%+var(--slant))),100%_calc((1-var(--swap))*(100%+var(--slant))-var(--slant)),100%_100%,0_100%)]';

    function scrollFallback(node: HTMLElement) {
        if (CSS.supports('animation-timeline', 'view()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/view-progress.js').then(({ viewProgress }) => {
            if (!cancelled) {
                stop = viewProgress(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    }

    function showFocused(
        event: FocusEvent & { currentTarget: HTMLElement },
        index: number,
    ) {
        if (
            !ref ||
            items.length < 2 ||
            !event.currentTarget.matches(':focus-visible') ||
            matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        const travel = ref.offsetHeight - window.innerHeight;

        window.scrollTo({
            top:
                window.scrollY +
                ref.getBoundingClientRect().top +
                (travel * index) / (items.length - 1),
            behavior: 'instant',
        });
    }
</script>

{#snippet picture(item: T, index: number, alt: string)}
    {#if media}
        {@render media(item, index)}
    {:else if item.image}
        <img src={item.image} {alt} loading="lazy" />
    {:else}
        <div
            aria-hidden="true"
            class={cn(
                'absolute inset-0 before:absolute after:absolute',
                SCENES[index % SCENES.length],
            )}
        ></div>
    {/if}
{/snippet}

<section
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="scroll-swap"
    style:--n={items.length}
    {...restProps}
    class={cn(
        'view-progress relative text-white [--slant:clamp(2rem,10vw,10rem)] [--view-progress-range:contain_0%_contain_100%] motion-safe:h-[calc(var(--n)*100svh)]',
        className,
    )}
>
    <div
        class="overflow-clip [--frame-h:calc(var(--frame-w)*1.25)] [--frame-w:min(46vw,15rem)] [--frame-x:calc(100%-var(--frame-w)-1.5rem)] [--frame-y:14%] motion-safe:sticky motion-safe:top-0 motion-safe:h-svh md:[--frame-w:min(26vw,24rem)] md:[--frame-x:calc(92%-var(--frame-w))] md:[--frame-y:calc(50%-var(--frame-h)/2)]"
    >
        <ol role="list">
            {#each items as item, i (i)}
                <li
                    style:--i={i}
                    class={cn(
                        'relative overflow-clip motion-reduce:h-[80svh]',
                        wipe,
                        i > 0 && i === items.length - 1 && 'z-20',
                    )}
                >
                    <div
                        class="absolute inset-0 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                    >
                        {@render picture(item, i, item.alt ?? '')}
                    </div>
                    <div
                        class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-transparent px-4 pt-32 pb-10 sm:px-8 sm:pb-12 lg:px-12"
                    >
                        <p class="mb-3 text-sm text-white/85 tabular-nums">
                            {i + 1} / {items.length}{#if item.category}<span
                                    class="ml-4"
                                >
                                    {item.category}
                                </span>{/if}
                        </p>
                        <Heading
                            as="h2"
                            class="mb-0 max-w-[12ch] text-[clamp(2.5rem,1.2rem+5.5vw,6rem)]/[0.98] tracking-tight text-white"
                        >
                            {item.title}
                        </Heading>
                        {#if item.href && action}
                            <a
                                href={item.href}
                                onfocus={(event) => showFocused(event, i)}
                                class="mt-6 inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition-colors outline-none hover:bg-white/85 focus-visible:ring-3 focus-visible:ring-white/60"
                            >
                                {action}<span class="sr-only">
                                    : {item.title}
                                </span>
                            </a>
                        {/if}
                    </div>
                </li>
            {/each}
        </ol>
        {#if items.length > 1}
            <div
                aria-hidden="true"
                inert
                data-tlxk="scroll-swap-frame"
                class="pointer-events-none absolute inset-0 z-10 [clip-path:inset(var(--frame-y)_calc(100%-var(--frame-x)-var(--frame-w))_calc(100%-var(--frame-y)-var(--frame-h))_var(--frame-x)_round_var(--radius))] motion-reduce:hidden"
            >
                {#each items.slice(1) as item, i (i)}
                    <div style:--i={i} class={wipe}>
                        <div
                            class="absolute top-(--frame-y) left-(--frame-x) h-(--frame-h) w-(--frame-w) [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {@render picture(item, i + 1, '')}
                            <p
                                class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-transparent px-4 pt-12 pb-3 text-sm"
                            >
                                {#if nextLabel}<span class="text-white/80">
                                        {nextLabel}
                                    </span>{/if}
                                <span class="block font-medium">
                                    {item.title}
                                </span>
                            </p>
                        </div>
                    </div>
                {/each}
            </div>
        {/if}
    </div>
</section>
