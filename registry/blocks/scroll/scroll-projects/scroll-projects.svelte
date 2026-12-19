<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollProjectsItem = {
        title: string;
        category?: string;
        href?: string;
        image?: string;
        alt?: string;
        color?: string;
    };

    export type ScrollProjectsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        label?: string;
        action?: string;
        items?: ScrollProjectsItem[];
        counter?: boolean;
        marquee?: boolean;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Selected work',
        title = 'Three projects, scrolled one by one',
        description = 'Each one takes the full screen for a moment, then the next slides over it.',
        label = 'Selected work',
        action = 'View project',
        items = [
            { title: 'Citadel', category: 'Housing, 2025', href: '#' },
            { title: 'Karama', category: 'Portrait series, 2024', href: '#' },
            { title: 'Lumen', category: 'Brand identity, 2024', href: '#' },
        ],
        counter = true,
        marquee = true,
        class: className,
        ...restProps
    }: ScrollProjectsProps = $props();

    const tones = [
        'bg-[oklch(0.3_0_0)]',
        'bg-[oklch(0.24_0_0)]',
        'bg-[oklch(0.36_0_0)]',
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
</script>

<section
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="scroll-projects"
    {...restProps}
    class={cn('pt-16 sm:pt-24', className)}
>
    <div class="mx-auto mb-16 max-w-2xl px-4 text-center sm:px-6">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ol role="list">
        {#each items as item, i (item.title)}
            <li
                class="group/project view-progress [--view-progress-range:cover_0%_cover_100%] motion-safe:h-[250dvh] motion-safe:not-first:-mt-[100dvh] motion-safe:last:h-[200dvh]"
            >
                <article
                    class="sticky top-0 isolate flex h-dvh flex-col overflow-clip bg-neutral-950 text-white motion-reduce:static"
                >
                    {#if item.image}
                        <img
                            src={item.image}
                            alt=""
                            loading="lazy"
                            class="absolute inset-0 -z-10 size-full scale-110 object-cover opacity-60 blur-2xl"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            style:background-color={item.color}
                            class={cn(
                                'absolute inset-0 -z-10 bg-radial-[at_50%_35%] opacity-70 blur-2xl',
                                !item.color && tones[i % tones.length],
                            )}
                        ></div>
                    {/if}
                    <div
                        aria-hidden="true"
                        class="absolute inset-0 -z-10 bg-linear-to-b from-black/50 via-black/20 to-black/70"
                    ></div>

                    <div
                        class="flex items-center justify-between px-4 pt-6 text-xs font-medium tracking-widest uppercase sm:px-8"
                    >
                        <p>{label}</p>
                        {#if counter}
                            <p aria-hidden="true" class="tabular-nums">
                                {String(i + 1).padStart(2, '0')} / {String(
                                    items.length,
                                ).padStart(2, '0')}
                            </p>
                        {/if}
                    </div>

                    <div
                        class="grid min-h-0 flex-1 place-items-center px-4 py-6 sm:px-8"
                    >
                        <div
                            class="aspect-4/5 h-auto sm:aspect-4/3 max-h-full w-[min(100%,42rem)] overflow-clip rounded-[calc(var(--radius)*1.5)] shadow-[0_40px_80px_-30px_oklch(0_0_0/0.8)] [scale:calc(0.72+0.28*clamp(0,(var(--view-progress)-0.08)/0.34,1))] motion-reduce:scale-100"
                        >
                            {#if item.image}
                                <img
                                    src={item.image}
                                    alt={item.alt ?? ''}
                                    loading="lazy"
                                    class="size-full object-cover"
                                />
                            {:else}
                                <div
                                    aria-hidden="true"
                                    style:background-color={item.color}
                                    class={cn(
                                        'size-full',
                                        !item.color && tones[i % tones.length],
                                    )}
                                ></div>
                            {/if}
                        </div>
                    </div>

                    <Heading
                        as="h3"
                        class={marquee
                            ? 'sr-only'
                            : 'mb-0 px-4 text-[clamp(2rem,1.25rem+3vw,3.5rem)]/none text-white sm:px-8'}
                    >
                        {item.title}
                    </Heading>
                    {#if marquee}
                        <div
                            aria-hidden="true"
                            class="overflow-clip [opacity:clamp(0,(var(--view-progress)-0.2)/0.12,1)]"
                        >
                            <p
                                class="flex w-max items-center gap-[0.4em] font-heading text-[clamp(3rem,1.5rem+7vw,9rem)]/none font-semibold tracking-tight whitespace-nowrap [translate:calc(var(--view-progress)*-20%)_0] motion-reduce:translate-none"
                            >
                                {#each Array.from({ length: 8 }, (_, copy) => copy) as copy (copy)}
                                    <span
                                        class={copy % 2 ? 'text-white/45' : ''}
                                    >
                                        {item.title}
                                    </span>
                                    <span
                                        class="size-[0.12em] rounded-full bg-white/60"
                                    ></span>
                                {/each}
                            </p>
                        </div>
                    {/if}

                    <div
                        class="flex flex-wrap items-center justify-between gap-4 px-4 pt-4 pb-6 text-sm sm:px-8"
                    >
                        {#if item.category}
                            <p class="text-white/80">{item.category}</p>
                        {/if}
                        {#if item.href}
                            <a
                                href={item.href}
                                class="rounded-full bg-white px-4 py-2 font-medium text-neutral-950 outline-none transition-colors hover:bg-white/85 focus-visible:ring-[3px] focus-visible:ring-white/60"
                            >
                                {action}<span class="sr-only">
                                    : {item.title}
                                </span>
                            </a>
                        {/if}
                    </div>

                    <div
                        aria-hidden="true"
                        class="pointer-events-none absolute inset-0 bg-black [opacity:calc(clamp(0,(var(--view-progress)-0.43)/0.28,1)*0.75)] group-last/project:hidden motion-reduce:hidden"
                    ></div>
                </article>
            </li>
        {/each}
    </ol>
</section>
