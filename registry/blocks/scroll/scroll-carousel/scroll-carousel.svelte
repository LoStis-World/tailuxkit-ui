<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollCarouselItem = {
        title: string;
        description?: string;
        href?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type ScrollCarouselProps<
        T extends ScrollCarouselItem = ScrollCarouselItem,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        items?: T[];
        action?: string;
        media?: Snippet<[item: T, index: number]>;
    };

    const TONES = [
        'bg-linear-to-br from-[oklch(0.5_0.1_45)] to-[oklch(0.3_0.06_30)]',
        'bg-linear-to-br from-[oklch(0.46_0.08_230)] to-[oklch(0.27_0.06_260)]',
        'bg-linear-to-br from-[oklch(0.47_0.08_150)] to-[oklch(0.28_0.05_165)]',
        'bg-linear-to-br from-[oklch(0.48_0.1_340)] to-[oklch(0.28_0.07_310)]',
    ];
</script>

<script lang="ts" generics="T extends ScrollCarouselItem = ScrollCarouselItem">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'What we do',
        title = 'One studio for the whole house',
        items = [
            {
                title: 'Interior',
                description:
                    'Rooms planned around how you use them, down to where the bag lands when you come home.',
                href: '#interior',
            },
            {
                title: 'Lighting',
                description:
                    'Lamps, switches and daylight drawn into one plan before the electrician arrives.',
                href: '#lighting',
            },
            {
                title: 'Garden',
                description:
                    'Beds, paths and a terrace that gets the last hour of sun.',
                href: '#garden',
            },
            {
                title: 'Furniture',
                description:
                    'Tables, shelves and benches built for the wall they stand against.',
                href: '#furniture',
            },
        ] as T[],
        action = 'See projects',
        media,
        class: className,
        ...restProps
    }: ScrollCarouselProps<T> = $props();

    const word =
        'font-heading text-(length:--word) leading-none font-bold tracking-tight whitespace-nowrap motion-safe:absolute motion-safe:top-1/2 motion-safe:left-1/2 motion-safe:translate-x-[calc(-50%+(var(--i)-var(--view-at))*var(--cell))] motion-safe:-translate-y-1/2';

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

        window.scrollTo({
            top:
                window.scrollY +
                ref.getBoundingClientRect().top +
                ((ref.offsetHeight - window.innerHeight) * index) /
                    (items.length - 1),
            behavior: 'instant',
        });
    }
</script>

<section
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="scroll-carousel"
    style:--n={items.length}
    style:--chars={Math.max(6, ...items.map((item) => item.title.length))}
    {...restProps}
    class={cn(
        'view-progress relative *:[--from:0] *:[--place:0] *:[--step:0] *:[--view-progress:0] [--view-at:calc(var(--from)+var(--step)*var(--step)*(3-2*var(--step)))] [--cell:min(88vw,56rem)] [--frame-h:min(50svh,calc(var(--frame-w)*1.3))] [--frame-w:min(58vw,23rem)] [--from:round(down,var(--place),1)] [--place:calc(var(--view-progress)*(var(--n)-1))] [--step:clamp(0,(var(--place)-var(--from)-0.25)/0.5,1)] [--view-progress-range:contain_0%_contain_100%] [--word:min(calc(var(--cell)/(var(--chars)*var(--kit-fit,0.62))),9rem)] motion-safe:h-[calc(100svh+(var(--n)-1)*80svh)] motion-reduce:py-16',
        className,
    )}
>
    <div
        class="overflow-clip motion-safe:sticky motion-safe:top-0 motion-safe:h-svh"
    >
        <div
            class="px-6 text-center motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-[max(5rem,9svh)]"
        >
            {#if eyebrow}
                <p class="mb-3 text-sm font-medium text-primary">
                    {eyebrow}
                </p>
            {/if}
            <Heading as="h2" class="mb-0 text-xl [--view-at:0] sm:text-2xl">
                {title}
            </Heading>
        </div>

        <ol
            role="list"
            class="motion-reduce:mx-auto motion-reduce:grid motion-reduce:max-w-5xl motion-reduce:gap-14 motion-reduce:px-6 motion-reduce:pt-12 sm:motion-reduce:grid-cols-2"
        >
            {#each items as item, i (i)}
                <li
                    style:--i={i}
                    class="motion-reduce:flex motion-reduce:flex-col motion-reduce:gap-4"
                >
                    <Heading
                        as="h3"
                        class={cn(
                            'mb-0 motion-safe:opacity-[max(0.25,1-abs(var(--i)_-_var(--view-at)))] motion-reduce:text-4xl',
                            word,
                        )}
                    >
                        {item.title}
                    </Heading>
                    <div
                        data-tlxk="scroll-carousel-picture"
                        class={cn(
                            'overflow-clip rounded-[calc(var(--radius)*2.5)] motion-safe:absolute motion-safe:top-[calc(50%-var(--frame-h)/2)] motion-safe:left-[calc(50%-var(--frame-w)/2)] motion-safe:h-(--frame-h) motion-safe:w-(--frame-w) motion-safe:[clip-path:inset(0_0_0_calc((1-var(--in))*100%)_round_calc(var(--radius)*2.5))] motion-safe:[--in:clamp(0,var(--view-at)-var(--i)+1,1)] motion-reduce:aspect-4/3 [&_img]:size-full [&_img]:object-cover motion-safe:[&_img]:translate-x-[calc((1-var(--in))*25%)] [&_picture]:contents',
                            !media && !item.image && TONES[i % TONES.length],
                        )}
                    >
                        {#if media}
                            {@render media(item, i)}
                        {:else if item.image}
                            <Picture
                                box={3 / 4}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 23}rem, (min-width: 64rem) ${zoom * 36}vw, (min-width: 48rem) ${zoom * 48}vw, ${zoom * 58}vw`}
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                                decoding="async"
                            />
                        {/if}
                    </div>
                    <div
                        class="flex flex-col gap-3 motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-[calc(50%+var(--frame-h)/2+1.5rem)] motion-safe:z-[calc(20-round(abs(var(--i)_-_var(--view-at)),1))] motion-safe:mx-auto motion-safe:max-w-md motion-safe:items-center motion-safe:px-6 motion-safe:text-center motion-safe:opacity-[calc(1-abs(var(--i)_-_var(--view-at))*2.5)]"
                    >
                        {#if item.description}
                            <p
                                class="text-pretty text-muted-foreground [--view-at:0]"
                            >
                                {item.description}
                            </p>
                        {/if}
                        {#if item.href && action}
                            <a
                                href={item.href}
                                onfocus={(event) => showFocused(event, i)}
                                class="w-fit [--view-at:0] rounded-sm py-1 font-medium underline underline-offset-4 outline-none hover:no-underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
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

        <div
            aria-hidden="true"
            data-tlxk="scroll-carousel-inside"
            class="pointer-events-none absolute top-[calc(50%-var(--frame-h)/2)] left-[calc(50%-var(--frame-w)/2)] z-10 h-(--frame-h) w-(--frame-w) overflow-clip rounded-[calc(var(--radius)*2.5)] bg-black/30 text-white motion-reduce:hidden"
        >
            {#each items as item, i (i)}
                <span style:--i={i} class={word}>{item.title}</span>
            {/each}
        </div>
    </div>
</section>
