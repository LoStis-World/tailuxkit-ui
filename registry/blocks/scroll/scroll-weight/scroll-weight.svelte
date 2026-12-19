<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollWeightProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        lines?: string[];
        description?: string;
        from?: number;
        to?: number;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        lines = ['Say it', 'quietly', 'at first,', 'then mean it'],
        description = 'We edit until every sentence carries its own weight, and then we stop.',
        from = 200,
        to = 800,
        class: className,
        ...restProps
    }: ScrollWeightProps = $props();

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
    data-tlxk="scroll-weight"
    style:--from={from}
    style:--to={to}
    {...restProps}
    class={cn(
        'mx-auto max-w-6xl overflow-x-clip px-4 py-[18vh] sm:px-6',
        className,
    )}
>
    <Heading
        as="h2"
        class="mb-0 flex flex-col font-heading text-[clamp(2.75rem,0.5rem+10.5vw,9.5rem)]/[1.02] tracking-[-0.03em]"
    >
        {#each lines as line, i (i)}
            <span
                {@attach scrollFallback}
                class="view-progress block whitespace-nowrap [--view-progress-range:cover_8%_cover_58%] [font-weight:calc(var(--from)+(var(--to)-var(--from))*var(--view-progress))]"
            >
                {line}{i < lines.length - 1 ? ' ' : ''}
            </span>
        {/each}
    </Heading>
    {#if description}
        <p class="mt-10 max-w-md text-lg text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
</section>
