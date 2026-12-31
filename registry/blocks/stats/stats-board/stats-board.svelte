<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BoardRow = {
        label: string;
        value: string;
        note?: string;
    };

    export type StatsBoardProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        rows?: BoardRow[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'The last 24 hours',
        title = 'Yesterday, straight from the road',
        description = 'Every figure on this board comes from the orders our couriers delivered yesterday.',
        rows = [
            { label: 'Deliveries', value: '12,840', note: 'Up 310' },
            { label: 'Delivered on time', value: '82%', note: 'Up 4' },
            { label: 'Cities', value: '34', note: 'New: Porto' },
            { label: 'Order to door', value: '24 min', note: 'Average' },
        ],
        class: className,
        ...restProps
    }: StatsBoardProps = $props();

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
    data-tlxk="stats-board"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-4xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <dl
        class="view-track mt-12 sm:mt-16 [--view-edge:cover] overflow-clip rounded-[calc(var(--radius)*1.5)] bg-[oklch(0.17_0_0)] ring-1 ring-white/10 p-2 font-mono text-[var(--board-ink,oklch(0.86_0.15_85))] shadow-[inset_0_2px_8px_oklch(0_0_0/0.6)] sm:p-4"
    >
        {#each rows as row, r (row.label)}
            <div
                class="grid items-center gap-x-6 gap-y-3 border-b border-white/10 px-3 py-5 last:border-b-0 sm:grid-cols-[1fr_auto_8rem]"
            >
                <dt class="text-sm text-[oklch(0.8_0_0)] uppercase">
                    {row.label}
                </dt>
                <dd class="flex gap-1 perspective-[600px]">
                    <span class="sr-only">{row.value}</span>
                    {#each [...row.value] as char, c (c)}
                        <span
                            aria-hidden="true"
                            style:--d={(r * 0.12 + c * 0.05).toFixed(2)}
                            class="relative grid h-[1.45em] w-[1.05em] place-items-center rounded-[3px] bg-[oklch(0.24_0_0)] text-[clamp(1.5rem,1rem+2vw,3rem)] leading-none shadow-[inset_0_-1px_0_oklch(0_0_0/0.5)] before:absolute before:inset-x-0 before:top-1/2 before:h-px before:bg-black/60 view-steps [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-steps:view-transform] [--view-from:calc(0.15+var(--d)*0.375)] [--view-to:calc(0.225+var(--d)*0.375)] [--transform-from:rotateX(-90deg)] [--transform-to:rotateX(0deg)]"
                        >
                            {char === ' ' ? '' : char}
                        </span>
                    {/each}
                </dd>
                {#if row.note}
                    <dd
                        class="text-xs text-[oklch(0.8_0_0)] uppercase sm:text-right"
                    >
                        {row.note}
                    </dd>
                {/if}
            </div>
        {/each}
    </dl>
</section>
