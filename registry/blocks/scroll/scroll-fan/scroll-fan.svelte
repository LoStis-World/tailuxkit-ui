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
    class={cn('view-track relative h-[220vh] motion-reduce:h-auto', className)}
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

        <ul
            role="list"
            style:--n={cards.length}
            class="grid w-full max-w-md max-lg:pb-[calc((var(--n)-1)*min(5.5rem,11dvh))] lg:w-auto lg:max-w-none"
        >
            {#each cards as card, i (card.title)}
                <li
                    style:--o={i - middle}
                    style:--i={i}
                    style:--z={cards.length - Math.round(Math.abs(i - middle))}
                    class={cn(
                        'z-(--i) col-start-1 row-start-1 flex h-36 flex-col gap-1 rounded-[calc(var(--radius)*2)] border p-5 text-start shadow-[0_20px_40px_-20px_oklch(0_0_0/0.45)] lg:z-(--z) lg:aspect-3/4 lg:h-auto lg:w-[min(17vw,13.5rem)] lg:justify-between lg:gap-4',
                        'view-steps [--view-steps:view-move,view-turn] [--view-to:0.7] [--move-from:0_0] [--move-to:0_calc(var(--i)*min(5.5rem,11dvh))] lg:[--move-to:calc(var(--o)*min(14rem,(100vw-17rem)/max(1,var(--n)-1)))_calc(var(--o)*var(--o)*0.9rem)] [--turn-from:0deg] [--turn-to:calc(var(--o)*-1deg)] lg:[--turn-to:calc(var(--o)*5deg)]',
                        '[translate:var(--move-to)] rotate-(--turn-to)',
                        surfaces[i % surfaces.length],
                    )}
                >
                    <Heading
                        as="h3"
                        class="mb-0 text-xl/snug wrap-break-word hyphens-auto text-current lg:text-2xl/snug"
                    >
                        {card.title}
                    </Heading>
                    <p class="text-pretty">
                        {card.description}
                    </p>
                </li>
            {/each}
        </ul>
    </div>
</section>
