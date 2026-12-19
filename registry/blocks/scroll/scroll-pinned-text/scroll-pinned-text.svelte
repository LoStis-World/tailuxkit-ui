<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScrollPinnedTextProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        text?: string;
        children?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Why we built it',
        text = 'Most jobs run late because nobody tells the crew what changed. YourProject tells them for you, on their phones, the moment a plan moves, until the job is done.',
        children,
        class: className,
        ...restProps
    }: ScrollPinnedTextProps = $props();

    const words = $derived(text.trim().split(/\s+/));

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
    data-tlxk="scroll-pinned-text"
    {...restProps}
    class={cn(
        'view-progress h-[300vh] [--view-progress-range:contain_0%_contain_90%] motion-reduce:h-auto',
        className,
    )}
>
    <div
        class="sticky top-0 flex h-dvh flex-col justify-center px-4 sm:px-6 motion-reduce:static motion-reduce:h-auto motion-reduce:py-24"
    >
        <div class="mx-auto w-full max-w-4xl">
            {#if eyebrow}
                <p class="mb-6 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading
                as="h2"
                class="mb-0 text-[clamp(1.75rem,1rem+3.2vw,3.75rem)]/[1.15] text-pretty"
            >
                {#each words as word, i (i)}<span
                        class="[--lit:clamp(0,calc((var(--view-progress)*1.2-var(--at))/0.2),1)] [color:color-mix(in_oklab,currentColor_calc(var(--lit)*100%),color-mix(in_oklab,currentColor_50%,transparent))]"
                        style:--at={words.length > 1
                            ? i / (words.length - 1)
                            : 0}
                    >
                        {word}{i < words.length - 1 ? ' ' : ''}
                    </span>{/each}
            </Heading>
            {#if children}
                <div class="mt-10">
                    {@render children()}
                </div>
            {/if}
        </div>
    </div>
</section>
