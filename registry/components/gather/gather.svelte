<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GatherProps<T> = WithElementRef<HTMLAttributes<HTMLElement>> & {
        items: T[];
        item: Snippet<[item: T, index: number]>;
        children: Snippet;
        overlay?: Snippet;
    };

    const places = [
        { wide: [14, 14, 19, 45], narrow: [-20, 32, 47, 34] },
        { wide: [67, 41, 19, 45], narrow: [73, 26, 47, 34] },
        { wide: [33, 67, 17, 42], narrow: [27, 73, 46, 34] },
        { wide: [50, 67, 17, 42], narrow: [27, -7, 46, 34] },
        { wide: [67, -4, 19, 45], narrow: [73, -8, 47, 34] },
        { wide: [14, 59, 19, 45], narrow: [-20, 66, 47, 34] },
        { wide: [33, -9, 34, 42], narrow: [-20, -2, 47, 34] },
        { wide: [-5, 28, 19, 45], narrow: [73, 60, 47, 34] },
        { wide: [86, 22, 19, 45], narrow: null },
    ];
</script>

<script lang="ts" generics="T">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        items,
        item,
        children,
        overlay,
        class: className,
        ...restProps
    }: GatherProps<T> = $props();

    function scrollFallback(node: HTMLElement) {
        if (CSS.supports('animation-timeline', 'view()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/view-progress.js').then(({ viewProgress }) => {
            if (!cancelled) {
                node.classList.add('view-progress');
                stop = viewProgress(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    }
</script>

<div
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="gather"
    {...restProps}
    class={cn(
        '[--cell:0.46] [--gather-gap:clamp(3px,0.45vw,9px)] [--gather-screen:max(100svh,30rem)] [--view-progress-range:contain_0%_contain_88%] [--view-progress:0] motion-safe:h-[var(--gather-length,230vh)] md:[--cell:0.34] motion-safe:md:h-[var(--gather-length,270vh)]',
        className,
    )}
>
    <div
        data-tlxk="gather-stage"
        class="relative isolate bg-background has-[[data-tlxk=gather-item]_:focus-visible]:[--view-progress-range:contain_-200%_contain_-100%] has-[[data-tlxk=gather-item]_:focus-visible]:[--view-progress:1] has-[[data-tlxk=gather-overlay]_:focus-visible]:[--view-progress-range:contain_200%_contain_300%] has-[[data-tlxk=gather-overlay]_:focus-visible]:[--view-progress:0] motion-safe:sticky motion-safe:top-0 motion-safe:h-(--gather-screen) motion-safe:overflow-clip motion-safe:[container-type:size] motion-reduce:grid motion-reduce:grid-cols-2 motion-reduce:gap-(--gather-gap) motion-reduce:[--view-progress:0] motion-reduce:md:grid-cols-3"
    >
        <div
            data-tlxk="gather-center"
            class="[--gather:calc(var(--view-progress)*var(--view-progress)*(3-2*var(--view-progress)))] motion-safe:absolute motion-safe:inset-0 motion-reduce:relative motion-reduce:col-span-full motion-reduce:h-(--gather-screen)"
        >
            {@render children()}
        </div>

        {#if overlay}
            <div
                data-tlxk="gather-overlay"
                class="pointer-events-none absolute inset-x-0 top-0 flex h-(--gather-screen) flex-col justify-end *:pointer-events-auto"
            >
                {@render overlay()}
            </div>
        {/if}

        {#each items.slice(0, places.length) as content, index (index)}
            {const { wide, narrow } = places[index]}
            <div
                data-tlxk="gather-item"
                style:--wide-x={wide[0]}
                style:--wide-y={wide[1]}
                style:--wide-w={wide[2]}
                style:--wide-h={wide[3]}
                style:--narrow-x={narrow?.[0]}
                style:--narrow-y={narrow?.[1]}
                style:--narrow-w={narrow?.[2]}
                style:--narrow-h={narrow?.[3]}
                class={cn(
                    '-z-1 overflow-clip rounded-(--radius) motion-reduce:aspect-square',
                    'motion-safe:absolute motion-safe:top-[calc(var(--y)*1%+var(--gather-gap))] motion-safe:left-[calc(var(--x)*1%+var(--gather-gap))] motion-safe:h-[calc(var(--h)*1%-2*var(--gather-gap))] motion-safe:w-[calc(var(--w)*1%-2*var(--gather-gap))]',
                    '[--h:var(--narrow-h)] [--w:var(--narrow-w)] [--x:var(--narrow-x)] [--y:var(--narrow-y)] md:[--h:var(--wide-h)] md:[--w:var(--wide-w)] md:[--x:var(--wide-x)] md:[--y:var(--wide-y)]',
                    !narrow && 'motion-safe:max-md:hidden',
                )}
            >
                {@render item(content, index)}
            </div>
        {/each}
    </div>
</div>
