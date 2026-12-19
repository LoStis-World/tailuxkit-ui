<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollMediaProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        caption?: string;
        media?: Snippet;
        children?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'The new studio',
        title = 'Room to think',
        caption = 'Two floors, one long window and a workshop at the back.',
        media,
        children,
        class: className,
        ...restProps
    }: ScrollMediaProps = $props();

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
    data-tlxk="scroll-media"
    {...restProps}
    class={cn(
        'view-progress relative h-[240vh] [--view-progress-range:contain_0%_contain_85%] motion-reduce:h-auto',
        className,
    )}
>
    <div
        class="sticky top-0 grid h-dvh place-items-center motion-reduce:static motion-reduce:h-auto motion-reduce:p-4 sm:motion-reduce:p-6"
    >
        <figure
            class="relative size-full overflow-clip bg-[oklch(0.3_0_0)] text-white [clip-path:inset(calc((1-var(--view-progress))*12%)_calc((1-var(--view-progress))*38%)_round_calc((1-var(--view-progress))*2rem))] motion-reduce:aspect-video motion-reduce:h-auto motion-reduce:rounded-[calc(var(--radius)*2)]"
        >
            <div
                class="absolute inset-0 [scale:calc(1.25-0.25*var(--view-progress))]"
            >
                {#if media}
                    {@render media()}
                {:else}
                    <div
                        aria-hidden="true"
                        class="absolute inset-0 bg-[oklch(0.3_0_0)]"
                    >
                        <div
                            class="absolute inset-x-[12%] bottom-0 h-[38%] rounded-t-[50%] bg-[oklch(0.22_0_0)]"
                        ></div>
                    </div>
                {/if}
            </div>
            <figcaption
                class="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black/60 via-black/10 to-transparent p-6 text-white [opacity:clamp(0,calc((var(--view-progress)-0.7)*4),1)] focus-within:[opacity:1] sm:p-12"
            >
                {#if children}
                    {@render children()}
                {:else}
                    {#if eyebrow}
                        <p class="mb-3 text-sm font-medium text-white/80">
                            {eyebrow}
                        </p>
                    {/if}
                    <Heading
                        as="h2"
                        class="mb-0 text-[clamp(2.25rem,1.2rem+4.5vw,5rem)]/[1.05] text-white"
                    >
                        {title}
                    </Heading>
                    {#if caption}
                        <p
                            class="mt-4 max-w-xl text-lg text-pretty text-white/85"
                        >
                            {caption}
                        </p>
                    {/if}
                {/if}
            </figcaption>
        </figure>
    </div>
</section>
