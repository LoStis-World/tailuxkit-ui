<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollFanCard = {
        title: string;
        description: string;
    };

    export type ScrollFanProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        cards?: ScrollFanCard[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'One app',
        title = 'Everything that used to be five tools',
        cards = [
            { title: 'Quotes', description: 'Signed on the phone.' },
            { title: 'Schedules', description: 'Planned in two minutes.' },
            { title: 'Reminders', description: 'Polite and on time.' },
            { title: 'Payments', description: 'Matched on their own.' },
            { title: 'Reports', description: 'Ready for your accountant.' },
        ],
        class: className,
        ...restProps
    }: ScrollFanProps = $props();

    const surfaces = [
        'bg-card text-card-foreground',
        'bg-[color-mix(in_oklab,var(--primary)_12%,var(--card))] text-card-foreground',
        'bg-primary text-primary-foreground',
        'bg-[color-mix(in_oklab,var(--primary)_12%,var(--card))] text-card-foreground',
        'bg-card text-card-foreground',
    ];

    const middle = $derived((cards.length - 1) / 2);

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
    data-tlxk="scroll-fan"
    {...restProps}
    class={cn(
        'view-progress relative h-[220vh] [--view-progress-range:contain_0%_contain_70%] motion-reduce:h-auto',
        className,
    )}
>
    <div
        class="sticky top-0 flex h-dvh flex-col items-center justify-center gap-12 overflow-clip px-4 motion-reduce:static motion-reduce:h-auto motion-reduce:py-24"
    >
        <div class="max-w-2xl text-center">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>

        <ul role="list" class="grid">
            {#each cards as card, i (card.title)}
                <li
                    style:--o={i - middle}
                    style:z-index={cards.length -
                        Math.round(Math.abs(i - middle))}
                    class={cn(
                        'flex aspect-3/4 w-[clamp(8rem,22vw,13rem)] flex-col justify-between rounded-[calc(var(--radius)*2)] border p-4 shadow-[0_20px_40px_-20px_oklch(0_0_0/0.45)] [grid-area:1/1] sm:p-5',
                        'motion-safe:[translate:calc(var(--o)*min(17vw,11rem)*var(--view-progress))_calc(var(--o)*var(--o)*0.9rem*var(--view-progress))] motion-safe:[rotate:calc(var(--o)*7deg*var(--view-progress))]',
                        'motion-reduce:[translate:calc(var(--o)*min(17vw,11rem))_calc(var(--o)*var(--o)*0.9rem)] motion-reduce:[rotate:calc(var(--o)*7deg)]',
                        surfaces[i % surfaces.length],
                    )}
                >
                    <span
                        class="font-heading text-sm font-semibold tabular-nums"
                    >
                        {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                        <Heading
                            as="h3"
                            class="mb-0 text-base/snug wrap-break-word hyphens-auto text-current sm:text-lg/snug"
                        >
                            {card.title}
                        </Heading>
                        <p class="mt-1 text-sm text-pretty">
                            {card.description}
                        </p>
                    </div>
                </li>
            {/each}
        </ul>
    </div>
</section>
