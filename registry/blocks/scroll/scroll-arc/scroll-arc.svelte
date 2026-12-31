<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollArcItem = {
        title: string;
        category?: string;
        href?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type ScrollArcProps<T extends ScrollArcItem = ScrollArcItem> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            title?: string;
            description?: string;
            items?: T[];
            media?: Snippet<[item: T, index: number]>;
        };
</script>

<script lang="ts" generics="T extends ScrollArcItem = ScrollArcItem">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'Posters',
        description = 'Printed in two colors, pasted up at night.',
        items = [
            { title: 'Night market', category: 'Festival', href: '#market' },
            { title: 'Brass Sunday', category: 'Concert', href: '#brass' },
            { title: 'Mind the gulls', category: 'Harbor', href: '#gulls' },
            { title: 'Open kiln', category: 'Workshop', href: '#kiln' },
            { title: 'Slow race', category: 'Cycling club', href: '#race' },
            { title: 'Last swim', category: 'Public pool', href: '#swim' },
        ] as T[],
        media,
        class: className,
        ...restProps
    }: ScrollArcProps<T> = $props();

    const shades = [
        'bg-[oklch(0.42_0_0)]',
        'bg-[oklch(0.5_0_0)]',
        'bg-[oklch(0.36_0_0)]',
        'bg-[oklch(0.46_0_0)]',
    ];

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

<section
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="scroll-arc"
    style:--n={items.length}
    {...restProps}
    class={cn(
        'view-track relative [--card:min(62vw,37svh,21rem)] [--top:22svh] sm:[--top:16svh] motion-safe:h-[calc(100svh+(var(--n)-1)*45svh)]',
        className,
    )}
>
    <div
        class="flex flex-col overflow-clip py-16 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:py-0"
    >
        <div
            class="px-4 text-center motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-[calc(var(--top)+var(--card)*1.25)]"
        >
            <Heading
                as="h2"
                class="mb-0 text-[min(22vw,30svh,19rem)]/[0.85] tracking-[-0.05em] text-balance"
            >
                {title}
            </Heading>
            {#if description}
                <p class="mt-6 text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>
        <ul
            role="list"
            class="motion-reduce:mt-12 motion-reduce:flex motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-6 motion-reduce:px-4"
        >
            {#each items as item, i (i)}
                <li
                    style:--i={i}
                    class="w-(--card) motion-safe:absolute motion-safe:top-(--top) motion-safe:left-1/2 view-steps [--last:calc(var(--n)-1)] [--view-steps:view-move,view-transform] [--view-ease:linear,cubic-bezier(0.3333,0,0.6667,0.3333)] [--move-from:calc(var(--i)*var(--card)*1.12-50%)_calc(var(--i)*var(--i)*var(--card)*0.13)] [--move-to:calc((var(--i)-var(--last))*var(--card)*1.12-50%)_calc((var(--i)-2*var(--last))*var(--i)*var(--card)*0.13)] [--transform-from:translateY(0)] [--transform-to:translateY(calc(var(--last)*var(--last)*var(--card)*0.13))]"
                >
                    <div
                        class="view-steps [--view-ease:linear] [--view-steps:view-turn] [--turn-from:calc(var(--i)*9deg)] [--turn-to:calc((var(--i)-var(--last))*9deg)] relative flex min-h-0 aspect-3/4 flex-col justify-end overflow-clip rounded-[calc(var(--radius)*2)] text-white shadow-lg has-focus-visible:ring-[3px] has-focus-visible:ring-ring [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                    >
                        {#if media}
                            {@render media(item, i)}
                        {:else if item.image}
                            <Picture
                                box={3 / 4}
                                sizes={(zoom) =>
                                    `(min-width: 64rem) ${zoom * 29}vw, (min-width: 48rem) ${zoom * 44}vw, ${zoom * 63}vw`}
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class={cn(
                                    'absolute inset-0',
                                    shades[i % shades.length],
                                )}
                            ></div>
                        {/if}
                        <div
                            class="z-1 bg-linear-to-t from-black/75 to-transparent px-4 pt-16 pb-4"
                        >
                            <Heading
                                as="h3"
                                class="mb-0 text-xl/tight text-white"
                            >
                                {#if item.href}
                                    <a
                                        href={item.href}
                                        onfocus={(event) =>
                                            showFocused(event, i)}
                                        class="outline-none after:absolute after:inset-0 after:z-10"
                                    >
                                        {item.title}
                                    </a>
                                {:else}
                                    {item.title}
                                {/if}
                            </Heading>
                            {#if item.category}
                                <p class="mt-1 text-white/85">
                                    {item.category}
                                </p>
                            {/if}
                        </div>
                    </div>
                </li>
            {/each}
        </ul>
    </div>
</section>
