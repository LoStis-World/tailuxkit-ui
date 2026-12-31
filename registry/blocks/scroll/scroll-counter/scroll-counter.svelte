<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollCounterStat = {
        value: number;
        prefix?: string;
        suffix?: string;
        label: string;
    };

    export type ScrollCounterProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        stats?: ScrollCounterStat[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Since 2020',
        title = 'Six years of jobs done on time',
        stats = [
            { value: 28, label: 'countries' },
            { value: 12, suffix: 'k', label: 'businesses' },
            { value: 98, suffix: '%', label: 'of jobs finished on schedule' },
            { value: 40, suffix: '+', label: 'trades on board' },
        ],
        class: className,
        ...restProps
    }: ScrollCounterProps = $props();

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
    data-tlxk="scroll-counter"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-16 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>

    <dl
        class="view-progress grid grid-cols-2 gap-x-8 gap-y-12 [--view-progress-range:cover_5%_cover_45%] md:grid-cols-4"
    >
        {#each stats as stat (stat.label)}
            <div
                class="relative flex flex-col-reverse gap-3 bg-linear-to-r from-muted to-muted bg-size-[100%_0.25rem] bg-no-repeat pt-8 before:absolute before:inset-x-0 before:top-0 before:h-1 before:origin-left before:scale-x-(--view-progress) before:bg-primary"
            >
                <dt class="text-pretty text-muted-foreground">
                    {stat.label}
                </dt>
                <dd
                    class="font-heading text-[clamp(2.75rem,1.4rem+5vw,5.5rem)]/none font-semibold tracking-tight tabular-nums"
                >
                    <span class="sr-only">
                        {stat.prefix ?? ''}{stat.value}{stat.suffix ?? ''}
                    </span>
                    <span
                        aria-hidden="true"
                        class="[counter-set:scroll-count_calc(var(--view-progress)*var(--to))] after:content-[counter(scroll-count)]"
                        style:--to={stat.value}
                    >
                        {stat.prefix ?? ''}
                    </span><span aria-hidden="true">{stat.suffix ?? ''}</span>
                </dd>
            </div>
        {/each}
    </dl>
</section>
