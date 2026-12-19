<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollTextProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        lines?: string[];
        description?: string;
        distance?: number;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        lines = ['Design that', 'gets out of', 'the way'],
        description = 'We make tools that people stop noticing after the first week, because they simply work.',
        distance = 30,
        class: className,
        ...restProps
    }: ScrollTextProps = $props();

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
    data-tlxk="scroll-text"
    style:--scroll-text-distance="{distance}%"
    {...restProps}
    class={cn(
        'view-progress overflow-x-clip py-[20vh] [--view-progress-range:cover_0%_cover_100%]',
        className,
    )}
>
    <Heading
        as="h2"
        style="--chars: {Math.max(...lines.map((line) => line.length), 1)}"
        class="mb-0 flex flex-col gap-[0.05em] text-[length:min(clamp(3rem,1rem+9vw,10rem),max(1.75rem,calc(90vw/(var(--chars)*0.66))))]/[0.95] font-semibold tracking-tight"
    >
        {#each lines as line, i (i)}
            <span
                class={cn(
                    'block w-max whitespace-nowrap motion-safe:[translate:calc((var(--view-progress)_-_0.5)*var(--scroll-text-distance)*var(--dir))_0]',
                    i % 2 === 0
                        ? 'ml-[4vw] [--dir:-1] sm:ml-[8vw]'
                        : 'ml-[8vw] sm:ml-[22vw] text-primary [--dir:1]',
                )}
            >
                {line}{i < lines.length - 1 ? ' ' : ''}
            </span>
        {/each}
    </Heading>
    {#if description}
        <p
            class="mx-auto mt-16 max-w-xl px-4 text-center text-lg text-pretty text-muted-foreground sm:px-6"
        >
            {description}
        </p>
    {/if}
</section>
