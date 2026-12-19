<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollZoomProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        caption?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Dashboard',
        title = 'Every open job on one screen',
        description = 'Scroll on to see which jobs run late, what starts next and what was finished this week.',
        caption = 'Late jobs first, then by start date.',
        media,
        class: className,
        ...restProps
    }: ScrollZoomProps = $props();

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
    data-tlxk="scroll-zoom"
    {...restProps}
    class={cn('pt-16 sm:pt-24', className)}
>
    <div class="mx-auto max-w-2xl px-4 text-center sm:px-6">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div
        class="view-progress h-[220vh] [--view-progress-range:contain_0%_contain_80%] motion-reduce:h-auto"
    >
        <div
            class="sticky top-0 flex h-dvh items-center justify-center p-4 sm:p-6 motion-reduce:static motion-reduce:h-auto motion-reduce:py-16"
        >
            <figure
                class="relative size-full overflow-clip rounded-[calc(1rem+(1-var(--view-progress))*2rem)] bg-background [scale:calc(0.6+0.4*var(--view-progress))] motion-reduce:aspect-video motion-reduce:h-auto"
            >
                {#if media}
                    {@render media()}
                {:else}
                    <div
                        aria-hidden="true"
                        class="absolute inset-0 grid place-items-center bg-foreground/10 p-6"
                    >
                        <div
                            class="flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-background p-5 text-foreground shadow-2xl sm:p-8"
                        >
                            {#each [['Halden Studio', 'Late', 'w-1/2'], ['Ostra', 'Late', 'w-2/5'], ['Pinecast', 'Starts Friday', 'w-3/5'], ['Marlow & Co', 'Starts in 9 days', 'w-1/3']] as [client, status, bar] (client)}
                                <div
                                    class="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 border-b pb-3 last:border-b-0 last:pb-0"
                                >
                                    <p class="text-sm font-medium">{client}</p>
                                    <p
                                        class={cn(
                                            'text-xs',
                                            status === 'Late'
                                                ? 'text-destructive dark:text-[oklch(from_var(--destructive)_0.72_c_h)]'
                                                : 'text-muted-foreground',
                                        )}
                                    >
                                        {status}
                                    </p>
                                    <div
                                        class={cn(
                                            'h-2 rounded-full bg-foreground/10',
                                            bar,
                                        )}
                                    ></div>
                                </div>
                            {/each}
                        </div>
                    </div>
                {/if}
                {#if caption}
                    <figcaption
                        class="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/50 to-transparent p-6 text-lg font-medium text-white [opacity:clamp(0,calc((var(--view-progress)-0.75)*4),1)] sm:p-8"
                    >
                        {caption}
                    </figcaption>
                {/if}
            </figure>
        </div>
    </div>
</section>
