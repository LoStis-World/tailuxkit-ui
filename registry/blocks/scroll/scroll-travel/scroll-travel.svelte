<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollTravelStop = {
        eyebrow?: string;
        title: string;
        description?: string;
    };

    export type ScrollTravelProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        stops?: ScrollTravelStop[];
        image?: PictureSource;
        alt?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'The Oslo stool',
        title = 'One stool, three rooms',
        description = 'Buy it for the kitchen and see where it ends up.',
        stops = [
            {
                eyebrow: 'Kitchen, 7 a.m.',
                title: 'An extra seat at breakfast',
                description:
                    'Light enough to pull over with one hand while the other holds the coffee.',
            },
            {
                eyebrow: 'Hallway, 8 a.m.',
                title: 'A place to tie your shoes',
                description:
                    'The seat is as high as a step, so you do not have to bend down far.',
            },
            {
                eyebrow: 'Bedroom, 11 p.m.',
                title: 'A table for your book',
                description:
                    'The top is flat and holds a lamp, a glass of water and two hundred pages.',
            },
        ],
        image,
        alt = '',
        media,
        class: className,
        ...restProps
    }: ScrollTravelProps = $props();

    function scrollFallback(node: HTMLElement) {
        if (CSS.supports('animation-timeline', 'view()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/view-progress.js').then(({ viewProgress }) => {
            if (!cancelled) {
                stop = viewProgress(node);
                node.dataset.scripted = '';
            }
        });

        return () => {
            cancelled = true;
            stop?.();
            delete node.dataset.scripted;
        };
    }
</script>

<section
    bind:this={ref}
    data-tlxk="scroll-travel"
    {...restProps}
    class={cn('bg-background', className)}
>
    <div class="mx-auto max-w-3xl px-4 pt-20 text-center sm:px-6 sm:pt-28">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-5 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div
        {@attach scrollFallback}
        data-tlxk="scroll-travel-track"
        style:--legs={Math.max(stops.length - 1, 0)}
        class="view-progress group/travel mx-auto grid max-w-6xl px-6 [--angle:0deg] [--view-progress-range:contain_0%_contain_100%] motion-safe:data-scripted:[--angle:calc(var(--view-progress)*var(--legs)*180deg)] motion-safe:supports-[animation-timeline:view()]:[--angle:calc(var(--view-progress)*var(--legs)*180deg)]"
    >
        <div
            class="pointer-events-none sticky top-0 z-10 grid h-[44svh] place-items-center self-start bg-background col-start-1 row-start-1 md:h-svh md:bg-transparent"
        >
            <div
                data-tlxk="scroll-travel-media"
                class="relative h-[34svh] w-3/5 translate-x-[calc(cos(var(--angle))*30%)] rotate-[calc(sin(var(--angle))*7deg)] scale-[calc(1-0.18*sin(var(--angle))*sin(var(--angle)))] overflow-clip rounded-[calc(var(--radius)*2.5)] bg-muted shadow-xl md:h-[min(66svh,38rem)] md:w-[42%] md:translate-x-[calc(cos(var(--angle))*66%)]"
            >
                {#if media}
                    {@render media()}
                {:else if image}
                    <Picture
                        box={3 / 4}
                        sizes={(zoom) =>
                            `(min-width: 80rem) ${zoom * 29}rem, (min-width: 48rem) ${zoom * 60}vw, ${zoom * 53}vw`}
                        src={image}
                        {alt}
                        loading="lazy"
                        decoding="async"
                        class="size-full object-cover"
                    />
                {:else}
                    <svg
                        viewBox="0 0 200 240"
                        aria-hidden="true"
                        preserveAspectRatio="xMidYMid slice"
                        class="size-full text-foreground"
                    >
                        <path
                            d="M0 178h200v62H0z"
                            fill="currentColor"
                            opacity="0.08"
                        />
                        <path
                            d="M66 118 50 200M134 118l16 82M86 118l-6 74M114 118l6 74M59 160h82"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="7"
                            stroke-linecap="round"
                            opacity="0.45"
                        />
                        <rect
                            x="50"
                            y="100"
                            width="100"
                            height="18"
                            rx="9"
                            fill="currentColor"
                            opacity="0.7"
                        />
                    </svg>
                {/if}
            </div>
        </div>

        <ol
            class="flex flex-col gap-[24svh] pt-[44svh] col-start-1 row-start-1 md:gap-[30svh] md:pt-0"
        >
            {#each stops as stop, i (i)}
                <li
                    class="flex min-h-[56svh] flex-col justify-center md:min-h-svh md:w-[42%] md:motion-safe:group-data-scripted/travel:even:ml-auto md:motion-safe:supports-[animation-timeline:view()]:even:ml-auto"
                >
                    {#if stop.eyebrow}
                        <p
                            class="mb-3 text-sm font-medium text-muted-foreground"
                        >
                            {stop.eyebrow}
                        </p>
                    {/if}
                    <Heading as="h3" class="mb-0 text-balance">
                        {stop.title}
                    </Heading>
                    {#if stop.description}
                        <p class="mt-4 text-pretty text-muted-foreground">
                            {stop.description}
                        </p>
                    {/if}
                </li>
            {/each}
        </ol>
    </div>
</section>
