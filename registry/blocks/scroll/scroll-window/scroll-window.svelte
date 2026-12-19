<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollWindowProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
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
        eyebrow = 'Cabin 4, Hardanger',
        title = 'Wake up above the water',
        description = 'A glass wall facing the fjord, a wood stove and a jetty of your own. Sleeps four.',
        caption = 'The view from the bed, at 6 a.m. in June.',
        media,
        children,
        class: className,
        ...restProps
    }: ScrollWindowProps = $props();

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
    data-tlxk="scroll-window"
    {...restProps}
    class={cn('py-16 sm:py-24', className)}
>
    <div
        data-tlxk="scroll-window-intro"
        class="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-[3fr_2fr] md:items-end"
    >
        <div>
            {#if eyebrow}
                <p class="mb-3 text-sm font-medium text-muted-foreground">
                    {eyebrow}
                </p>
            {/if}
            <Heading
                as="h2"
                class="mb-0 text-[clamp(2.25rem,1.4rem+3.6vw,4.5rem)]/[1.05] text-balance"
            >
                {title}
            </Heading>
        </div>
        {#if description}
            <p class="text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <figure
        {@attach scrollFallback}
        data-tlxk="scroll-window-frame"
        class="view-progress relative mt-12 h-[85svh] min-h-96 overflow-clip bg-[oklch(0.3_0_0)] text-white [--view-progress-range:entry_0%_cover_50%] [clip-path:inset(calc((1-var(--view-progress))*10%)_calc((1-var(--view-progress))*16%)_round_calc((1-var(--view-progress))*36px))] sm:mt-16"
    >
        <div
            class="absolute inset-0 [scale:calc(1.15-0.15*var(--view-progress))]"
        >
            {#if media}
                {@render media()}
            {:else}
                <div aria-hidden="true" class="absolute inset-0">
                    <div
                        class="absolute top-[18%] right-[22%] size-[clamp(4rem,10vw,9rem)] rounded-full bg-[oklch(0.42_0_0)]"
                    ></div>
                    <div
                        class="absolute inset-x-0 bottom-0 h-[42%] bg-[oklch(0.24_0_0)]"
                    ></div>
                    <div
                        class="absolute bottom-[42%] -left-[10%] h-[34%] w-[70%] rounded-t-[50%] bg-[oklch(0.36_0_0)]"
                    ></div>
                    <div
                        class="absolute right-[-5%] bottom-[42%] h-[24%] w-[55%] rounded-t-[50%] bg-[oklch(0.34_0_0)]"
                    ></div>
                </div>
            {/if}
        </div>
        {#if children || caption}
            <figcaption
                class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent px-6 pt-16 pb-6 sm:px-12 sm:pb-10"
            >
                {#if children}
                    {@render children()}
                {:else}
                    <p class="max-w-md text-base text-white/90 sm:text-lg">
                        {caption}
                    </p>
                {/if}
            </figcaption>
        {/if}
    </figure>
</section>
