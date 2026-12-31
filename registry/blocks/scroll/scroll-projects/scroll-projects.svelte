<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollProjectsItem = {
        title: string;
        category?: string;
        href?: string;
        image?: PictureSource;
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
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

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
    class={cn('pt-20 sm:pt-28', className)}
>
    <div class="mx-auto mb-16 max-w-2xl px-4 text-center sm:px-6">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ol role="list">
        {#each items as item, i (item.title)}
            <li
                class="group/project view-track [--view-edge:cover] motion-safe:h-[250dvh] motion-safe:not-first:-mt-[100dvh] motion-safe:last:h-[200dvh]"
            >
                <article
                    class="sticky top-0 isolate flex h-dvh flex-col overflow-clip bg-neutral-950 text-white after:absolute after:inset-0 after:-z-10 after:bg-linear-to-b after:from-black/50 after:via-black/20 after:to-black/70 motion-reduce:static"
                >
                    {#if item.image}
                        <Picture
                            sizes="20rem"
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
                        class="flex items-center justify-between px-4 pt-6 font-medium sm:px-8"
                    >
                        <p>{label}</p>
                        {#if counter}
                            <p aria-hidden="true" class="tabular-nums">
                                {i + 1} / {items.length}
                            </p>
                        {/if}
                    </div>

                    <div
                        class="grid min-h-0 flex-1 place-items-center px-4 py-6 sm:px-8"
                    >
                        <div
                            class="min-h-0 aspect-4/5 h-auto sm:aspect-4/3 max-h-full w-[min(100%,42rem)] overflow-clip rounded-[calc(var(--radius)*2)] shadow-[0_40px_80px_-30px_oklch(0_0_0/0.8)] view-steps [--view-steps:view-scale] [--view-from:0.08] [--view-to:0.42] [--scale-from:0.72] [--scale-to:1]"
                        >
                            {#if item.image}
                                <Picture
                                    box={4 / 3}
                                    sizes={(zoom) =>
                                        `(min-width: 80rem) ${zoom * 42}rem, (min-width: 64rem) ${zoom * 66}vw, (min-width: 40rem) ${zoom * 88}vw, ${zoom * 153}vw`}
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
                            : 'mb-0 px-4 text-white sm:px-8'}
                    >
                        {item.title}
                    </Heading>
                    {#if marquee}
                        <div
                            aria-hidden="true"
                            class="view-steps overflow-clip [--view-steps:view-fade] [--view-from:0.2] [--view-to:0.32]"
                        >
                            <p
                                class="flex w-max items-center gap-[0.4em] font-heading text-[clamp(3rem,1.5rem+7vw,9rem)]/none font-semibold tracking-tight whitespace-nowrap view-steps [--view-steps:view-move] [--view-from:0] [--view-to:1] [--move-from:0_0] [--move-to:-20%_0]"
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
                        class="flex flex-wrap items-center justify-between gap-4 px-4 pt-4 pb-6 sm:px-8"
                    >
                        {#if item.category}
                            <p class="text-white/80">{item.category}</p>
                        {/if}
                        {#if item.href}
                            <Button
                                size="lg"
                                href={item.href}
                                class="bg-white text-neutral-950 hover:bg-white/85 focus-visible:ring-white/60"
                            >
                                {action}<span class="sr-only">
                                    : {item.title}
                                </span>
                            </Button>
                        {/if}
                    </div>

                    <div
                        aria-hidden="true"
                        class="pointer-events-none absolute inset-0 bg-black view-steps [--view-steps:view-fade] [--view-from:0.43] [--view-to:0.71] [--fade-to:0.75] group-last/project:hidden motion-reduce:hidden"
                    ></div>
                </article>
            </li>
        {/each}
    </ol>
</section>
