<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollStrataShade = 'darken' | 'lighten';

    export type ScrollStrataSection = {
        eyebrow?: string;
        title: string;
        description?: string;
    };

    export type ScrollStrataProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        heroEyebrow?: string;
        heroTitle?: string;
        sections?: ScrollStrataSection[];
        shade?: ScrollStrataShade;
        media?: Snippet;
    };

    const TERRACES = [
        'M-240 600V278H32C87 278 87 243 142 243H270C342 243 342 283 413 283H713C769 283 769 241 824 241H1090C1164 241 1164 260 1239 260H1412C1497 260 1497 259 1583 259H1845C1901 259 1901 259 1958 259V600Z',
        'M-240 600V270H-116C-42 270 -42 302 31 302H186C254 302 254 259 322 259H606C651 259 651 301 697 301H825C914 301 914 260 1003 260H1213C1291 260 1291 280 1369 280H1617C1706 280 1706 279 1796 279H1954C2008 279 2008 300 2061 300V600Z',
        'M-240 600V318H-23C50 318 50 284 124 284H413C480 284 480 323 547 323H669C746 323 746 280 823 280H1003C1063 280 1063 323 1123 323H1278C1335 323 1335 281 1392 281H1672C1731 281 1731 300 1790 300H1945C2007 300 2007 300 2069 300V600Z',
        'M-240 600V338H-41C34 338 34 306 109 306H406C496 306 496 343 585 343H879C954 343 954 303 1028 303H1320C1370 303 1370 338 1419 338H1701C1755 338 1755 303 1810 303H2088C2156 303 2156 348 2223 348V600Z',
        'M-240 600V330H-85C-28 330 -28 367 30 367H283C351 367 351 330 419 330H708C762 330 762 369 816 369H990C1076 369 1076 318 1162 318H1475C1521 318 1521 368 1567 368H1709C1757 368 1757 324 1805 324H2048C2116 324 2116 339 2184 339V600Z',
    ];
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        heroEyebrow = 'Quarry and workshop',
        heroTitle = 'Stone from one hill, cut to order.',
        sections = [
            {
                eyebrow: 'What we cut',
                title: 'Every slab keeps its layers.',
                description:
                    'We saw along the grain, so the pattern in the rock runs through the finished table, step or sink.',
            },
            {
                eyebrow: 'How to order',
                title: 'Pick your block in the yard.',
                description:
                    'Walk between the stones, choose one and tell us the size. We call you when it is cut.',
            },
        ],
        shade = 'darken',
        media,
        class: className,
        ...restProps
    }: ScrollStrataProps = $props();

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
</script>

<section
    bind:this={ref}
    data-tlxk="scroll-strata"
    data-shade={shade}
    {...restProps}
    class={cn(
        'group/strata relative isolate overflow-x-clip [--strata-height:clamp(9rem,20vw,19rem)]',
        className,
    )}
>
    <div
        class="sticky top-0 -z-10 h-dvh overflow-clip motion-reduce:static motion-reduce:h-[80dvh]"
    >
        {#if media}
            {@render media()}
        {:else}
            <div
                aria-hidden="true"
                class="absolute inset-0 bg-[oklch(0.3_0_0)]"
            ></div>
        {/if}
        <div
            class="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/55 via-black/10 to-transparent px-4 pb-[calc(var(--strata-height)+1.5rem)] text-white sm:px-6"
        >
            <div class="mx-auto w-full max-w-6xl">
                {#if heroEyebrow}
                    <p class="mb-4 text-sm font-medium text-white/80">
                        {heroEyebrow}
                    </p>
                {/if}
                <p
                    class="max-w-3xl font-heading text-[clamp(2.25rem,1.2rem+4.5vw,5rem)]/[1.05] font-semibold tracking-tight text-balance"
                >
                    {heroTitle}
                </p>
            </div>
        </div>
    </div>

    {#each sections as section, i (i)}
        <div
            data-tlxk="scroll-strata-section"
            class="relative grid min-h-svh content-center bg-(--floor) px-4 pt-24 pb-[calc(var(--strata-height)+1.5rem)] [--floor:var(--background)] not-last:motion-safe:sticky not-last:motion-safe:top-0 last:pb-24 odd:text-background odd:[--floor:var(--foreground)] sm:px-6"
        >
            <div
                {@attach scrollFallback}
                aria-hidden="true"
                data-tlxk="scroll-strata-edge"
                class="view-progress pointer-events-none absolute inset-x-0 bottom-[calc(100%-1px)] h-(--strata-height) [--view-progress-range:cover_25%_cover_100%] [clip-path:inset(-50%_0_0)] motion-reduce:[--view-progress:0.5]"
            >
                <svg
                    viewBox="0 0 1600 400"
                    preserveAspectRatio="none"
                    style:--flip={i % 2 ? -1 : 1}
                    class="absolute bottom-0 left-1/2 h-full w-full min-w-[60rem] -translate-x-1/2 scale-x-(--flip) overflow-visible [--fan:calc(4*var(--view-progress)*(1-var(--view-progress)))]"
                >
                    {#each TERRACES as terrace, layer (layer)}
                        <path
                            d={terrace}
                            style:--i={layer}
                            style:--drift={(layer % 2 ? 1 : -1) *
                                (90 + layer * 25)}
                            class="[translate:calc((var(--view-progress)-0.5)*var(--drift)*1px)_calc((var(--i)-4)*var(--fan)*46px)] fill-[oklch(from_var(--strata,var(--primary))_calc(l*(1-0.2*var(--i)))_calc(c*(1-0.1*var(--i)))_h)] group-data-[shade=lighten]/strata:fill-[oklch(from_var(--strata,var(--primary))_calc(l+(0.95-l)*0.27*var(--i))_calc(c*(1-0.2*var(--i)))_h)] last:[translate:none] last:fill-(--floor)!"
                        />
                    {/each}
                </svg>
            </div>
            <div class="mx-auto w-full max-w-6xl">
                {#if section.eyebrow}
                    <p class="mb-4 text-sm font-medium opacity-75">
                        {section.eyebrow}
                    </p>
                {/if}
                <Heading
                    as="h2"
                    class="mb-0 max-w-3xl text-[clamp(2rem,1.3rem+3vw,4rem)]/[1.05] text-current"
                >
                    {section.title}
                </Heading>
                {#if section.description}
                    <p class="mt-6 max-w-2xl text-lg text-pretty opacity-80">
                        {section.description}
                    </p>
                {/if}
            </div>
        </div>
    {/each}
</section>
