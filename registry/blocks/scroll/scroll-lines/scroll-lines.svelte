<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollLinesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        lines?: string[];
        description?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Our promise',
        lines = [
            'No setup fees.',
            'No contracts.',
            'No surprises',
            'on your bill.',
        ],
        description = 'You pay for the months you use YourProject, and you can stop at the end of any of them.',
        class: className,
        ...restProps
    }: ScrollLinesProps = $props();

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
    data-tlxk="scroll-lines"
    {...restProps}
    class={cn('mx-auto max-w-5xl px-4 py-[18vh] sm:px-6', className)}
>
    {#if eyebrow}
        <p class="mb-8 text-sm font-medium text-primary">{eyebrow}</p>
    {/if}
    <Heading
        as="h2"
        class="mb-0 text-[clamp(2.5rem,1.2rem+5.5vw,6.5rem)]/[1] font-semibold tracking-tight"
    >
        {#each lines as line, i (i)}
            <span
                class="view-progress block overflow-clip pb-[0.1em] [--view-progress-range:cover_5%_cover_35%]"
            >
                <span
                    class="block motion-safe:[translate:0_calc((1_-_var(--view-progress))*110%)]"
                >
                    {line}{i < lines.length - 1 ? ' ' : ''}
                </span>
            </span>
        {/each}
    </Heading>
    {#if description}
        <p class="mt-10 max-w-xl text-lg text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
</section>
