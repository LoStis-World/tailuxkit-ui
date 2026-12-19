<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollSequenceStep = {
        title: string;
        description: string;
        image?: string;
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

    const tints = ['bg-foreground/10', 'bg-foreground/16', 'bg-foreground/7'];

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
        'view-progress relative motion-safe:h-[calc(100vh+var(--n)*70vh)] [--view-progress-range:contain_0%_contain_100%]',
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
                    class="grid items-center gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16 motion-safe:[grid-area:1/1] motion-safe:[opacity:clamp(0,min(calc((var(--view-progress)*(var(--n)_-_1)_-_var(--i)_+_0.75)*2),calc((var(--i)_+_0.75_-_var(--view-progress)*(var(--n)_-_1))*2)),1)]"
                >
                    <div
                        class="motion-safe:[opacity:clamp(0,min(calc((var(--view-progress)*(var(--n)_-_1)_-_var(--i)_+_0.5)*5),calc((var(--i)_+_0.5_-_var(--view-progress)*(var(--n)_-_1))*5)),1)]"
                    >
                        <p
                            class="mb-3 font-heading text-sm font-semibold text-muted-foreground tabular-nums"
                        >
                            {String(i + 1).padStart(2, '0')} / {String(
                                steps.length,
                            ).padStart(2, '0')}
                        </p>
                        <Heading
                            as="h2"
                            class="mb-0 text-[clamp(2rem,1.2rem+3vw,3.5rem)]/[1.05]"
                        >
                            {step.title}
                        </Heading>
                        <p
                            class="mt-4 max-w-md text-lg text-pretty text-muted-foreground"
                        >
                            {step.description}
                        </p>
                    </div>
                    {#if media}
                        <div
                            class="aspect-4/3 w-full overflow-clip rounded-[calc(var(--radius)*2)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {@render media(step, i)}
                        </div>
                    {:else if step.image}
                        <img
                            src={step.image}
                            alt={step.alt ?? ''}
                            loading="lazy"
                            class="aspect-4/3 w-full rounded-[calc(var(--radius)*2)] object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'aspect-4/3 w-full rounded-[calc(var(--radius)*2)]',
                                tints[i % tints.length],
                            )}
                        ></div>
                    {/if}
                </li>
            {/each}
        </ol>
    </div>
</section>
