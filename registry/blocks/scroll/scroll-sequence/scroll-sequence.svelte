<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollSequenceStep = {
        title: string;
        description: string;
        image?: PictureSource;
        alt?: string;
    };

    export type ScrollSequenceProps<
        T extends ScrollSequenceStep = ScrollSequenceStep,
    > = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        steps?: T[];
        media?: Snippet<[item: T, index: number]>;
    };
</script>

<script lang="ts" generics="T extends ScrollSequenceStep = ScrollSequenceStep">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'From sketch to shelf',
        steps = [
            {
                title: 'Sketch',
                description:
                    'Every lamp starts as a pencil drawing on the workshop wall.',
            },
            {
                title: 'Turn',
                description:
                    'The base is turned from a single block of ash on the lathe.',
            },
            {
                title: 'Wire',
                description:
                    'Cloth cable, brass fittings and a dimmer you can feel.',
            },
            {
                title: 'Ship',
                description: 'Packed in paper and sent within three days.',
            },
        ] as T[],
        media,
        class: className,
        ...restProps
    }: ScrollSequenceProps<T> = $props();

    const tints = [
        'bg-[color-mix(in_oklab,var(--foreground)_10%,var(--background))]',
        'bg-[color-mix(in_oklab,var(--foreground)_18%,var(--background))]',
        'bg-[color-mix(in_oklab,var(--foreground)_6%,var(--background))]',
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
    data-tlxk="scroll-sequence"
    style:--n={steps.length}
    {...restProps}
    class={cn(
        'view-track relative motion-safe:h-[calc(100vh+var(--n)*70vh)]',
        className,
    )}
>
    <div
        class="mx-auto flex max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 motion-safe:sticky motion-safe:top-0 motion-safe:h-dvh"
    >
        {#if eyebrow}
            <p class="mb-8 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <ol role="list" class="grid gap-16 motion-safe:gap-0">
            {#each steps as step, i (step.title)}
                <li
                    style:--i={i}
                    class="group grid items-center gap-8 motion-safe:max-md:gap-2 md:grid-cols-[1fr_1.2fr] md:gap-16 motion-safe:col-start-1 motion-safe:row-start-1"
                >
                    <div
                        class="motion-safe:self-stretch motion-safe:overflow-clip motion-safe:mask-[linear-gradient(transparent,#000_1.5rem,#000_calc(100%-1.5rem),transparent)]"
                    >
                        <div
                            class="h-full group-not-last:view-steps [--move-to:0_-100%] [--view-ease:ease-in-out] [--view-from:calc((var(--i)+0.2)/max(1,var(--n)-1))] [--view-steps:view-move] [--view-to:calc((var(--i)+0.8)/max(1,var(--n)-1))]"
                        >
                            <div
                                class="flex h-full flex-col justify-center motion-safe:max-md:py-6 group-not-first:view-steps [--move-from:0_100%] [--move-to:0_0] [--view-from:calc((var(--i)-0.8)/max(1,var(--n)-1))] [--view-to:calc((var(--i)-0.2)/max(1,var(--n)-1))]"
                            >
                                <p
                                    class="mb-3 font-medium text-muted-foreground tabular-nums"
                                >
                                    {i + 1} / {steps.length}
                                </p>
                                <Heading as="h2" class="mb-0">
                                    {step.title}
                                </Heading>
                                <p
                                    class="mt-4 min-h-[2lh] max-w-md text-pretty text-muted-foreground"
                                >
                                    {step.description}
                                </p>
                            </div>
                        </div>
                    </div>
                    {#if media}
                        <div
                            class="min-h-0 aspect-4/3 w-full overflow-clip rounded-[calc(var(--radius)*2.5)] bg-background group-not-first:view-steps [--clip-from:inset(100%_0_0)] [--clip-to:inset(0)] [--view-ease:ease-in-out] [--view-from:calc((var(--i)-0.8)/max(1,var(--n)-1))] [--view-steps:view-clip] [--view-to:calc((var(--i)-0.2)/max(1,var(--n)-1))] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {@render media(step, i)}
                        </div>
                    {:else if step.image}
                        <Picture
                            box={4 / 3}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 35.5}rem, (min-width: 48rem) ${zoom * 49}vw, ${zoom * 92}vw`}
                            src={step.image}
                            alt={step.alt ?? ''}
                            loading="lazy"
                            class="aspect-4/3 w-full rounded-[calc(var(--radius)*2.5)] object-cover group-not-first:view-steps [--clip-from:inset(100%_0_0)] [--clip-to:inset(0)] [--view-ease:ease-in-out] [--view-from:calc((var(--i)-0.8)/max(1,var(--n)-1))] [--view-steps:view-clip] [--view-to:calc((var(--i)-0.2)/max(1,var(--n)-1))]"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'aspect-4/3 w-full rounded-[calc(var(--radius)*2.5)] group-not-first:view-steps [--clip-from:inset(100%_0_0)] [--clip-to:inset(0)] [--view-ease:ease-in-out] [--view-from:calc((var(--i)-0.8)/max(1,var(--n)-1))] [--view-steps:view-clip] [--view-to:calc((var(--i)-0.2)/max(1,var(--n)-1))]',
                                tints[i % tints.length],
                            )}
                        ></div>
                    {/if}
                </li>
            {/each}
        </ol>
    </div>
</section>
