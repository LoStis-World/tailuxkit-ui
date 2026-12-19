<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollGlideStep = {
        label: string;
        title: string;
        description: string;
        image?: string;
        alt?: string;
    };

    export type ScrollGlideProps<T extends ScrollGlideStep = ScrollGlideStep> =
        WithElementRef<HTMLAttributes<HTMLElement>> & {
            eyebrow?: string;
            title?: string;
            description?: string;
            steps?: T[];
            media?: Snippet<[step: T, index: number]>;
        };
</script>

<script lang="ts" generics="T extends ScrollGlideStep = ScrollGlideStep">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    const defaultSteps: ScrollGlideStep[] = [
        {
            label: 'Measure',
            title: 'Measure once, on site',
            description:
                'The crew walks the rooms with the app open. Walls, windows and sockets go straight into the plan.',
        },
        {
            label: 'Quote',
            title: 'A quote by the next morning',
            description:
                'Materials and hours come from the measurements, so the price does not change halfway through.',
        },
        {
            label: 'Schedule',
            title: 'Trades in the right order',
            description:
                'Electricians before plasterers, painters last. Everyone sees the week they are booked for.',
        },
        {
            label: 'Build',
            title: 'Photos at the end of each day',
            description:
                'The site lead posts what got done. You follow along without calling anyone.',
        },
        {
            label: 'Hand over',
            title: 'A walk-through and a checklist',
            description:
                'Snags go on a list with photos. The job closes when the last one is ticked off.',
        },
    ];

    let {
        ref = $bindable(null),
        eyebrow = 'How a job runs',
        title = 'From first visit to handover',
        description = 'Keep scrolling to follow one renovation through the app.',
        steps = defaultSteps as T[],
        media,
        class: className,
        ...restProps
    }: ScrollGlideProps<T> = $props();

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
    data-tlxk="scroll-glide"
    style:--items={steps.length}
    {...restProps}
    class={cn(
        'view-progress relative h-[calc(100vh+var(--items)*70vh)] [--glide-s:calc(var(--view-progress)*(var(--items)-1))] [--glide-k:round(down,var(--glide-s),1)] [--glide-t:calc(var(--glide-s)-var(--glide-k))] [--view-progress-range:contain_0%_contain_100%] motion-reduce:h-auto',
        className,
    )}
>
    <div
        class="sticky top-0 mx-auto grid h-dvh max-w-6xl content-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-center lg:gap-14 motion-reduce:static motion-reduce:h-auto motion-reduce:py-20"
    >
        <div class="flex min-w-0 flex-col">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            {#if description}
                <p class="mt-4 text-lg text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
            <ol
                data-tlxk="scroll-glide-steps"
                class="relative isolate mt-8 grid max-w-xs auto-rows-fr text-sm max-lg:hidden"
            >
                <li
                    aria-hidden="true"
                    class="absolute inset-x-0 top-[calc(100%/var(--items)*(var(--glide-k)+clamp(0,(var(--glide-t)-0.45)/0.35,1)))] h-[calc(100%/var(--items)*(1+clamp(0,(var(--glide-t)-0.2)/0.35,1)-clamp(0,(var(--glide-t)-0.45)/0.35,1)))] -z-10 rounded-[calc(var(--radius)*0.75)] bg-foreground/8 motion-reduce:hidden"
                ></li>
                {#each steps as step, i (i)}
                    <li
                        style:--i={i}
                        class="flex items-center gap-3 px-3 py-2 opacity-[calc(0.45+0.55*(1-min(1,max(round(var(--glide-s))-var(--i),var(--i)-round(var(--glide-s))))))] motion-reduce:opacity-100"
                    >
                        <span
                            class="text-xs text-muted-foreground tabular-nums"
                        >
                            {String(i + 1).padStart(2, '0')}
                        </span>
                        <span class="truncate font-medium">{step.label}</span>
                    </li>
                {/each}
            </ol>
        </div>

        <ol
            class="grid min-w-0 *:[grid-area:1/1] motion-reduce:gap-6 motion-reduce:*:[grid-area:auto]"
        >
            {#each steps as step, i (i)}
                <li
                    style:--i={i}
                    class="flex min-w-0 flex-col overflow-clip rounded-3xl border bg-card text-card-foreground [--glide-r:clamp(0,(var(--glide-s)-var(--i)+0.8)/0.6,1)] motion-safe:not-first:[mask-image:conic-gradient(from_-90deg_at_50%_100%,#000_calc(var(--glide-r)*180deg),transparent_0)]"
                >
                    {#if media}
                        <div
                            class="aspect-16/10 w-full overflow-clip [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                        >
                            {@render media(step, i)}
                        </div>
                    {:else if step.image}
                        <img
                            src={step.image}
                            alt={step.alt ?? ''}
                            loading="lazy"
                            class="aspect-16/10 w-full object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class={cn(
                                'relative aspect-16/10 w-full',
                                tints[i % tints.length],
                            )}
                        >
                            <span
                                class="absolute bottom-4 left-5 font-heading text-6xl font-semibold text-card-foreground/25 tabular-nums"
                            >
                                {String(i + 1).padStart(2, '0')}
                            </span>
                        </div>
                    {/if}
                    <div class="flex flex-col gap-2 p-6">
                        <p class="text-sm text-muted-foreground lg:hidden">
                            {String(i + 1).padStart(2, '0')} · {step.label}
                        </p>
                        <Heading as="h3" class="mb-0 text-xl/snug">
                            {step.title}
                        </Heading>
                        <p class="text-pretty text-muted-foreground">
                            {step.description}
                        </p>
                    </div>
                </li>
            {/each}
        </ol>
    </div>
</section>
