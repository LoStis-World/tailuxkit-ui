<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { DotMorphShape } from './morph.js';

    export type { DotMorphShape };

    export type DotMorphProps = WithElementRef<
        Omit<HTMLAttributes<HTMLDivElement>, 'children'>
    > & {
        shapes: DotMorphShape[];
        label?: string;
        count?: number;
        size?: number;
        track?: Element | null;
        progress?: number;
    };
</script>

<script lang="ts">
    import { untrack } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { morph, type MorphHandle } from './morph.js';

    let {
        ref = $bindable(null),
        shapes,
        label,
        count = 1200,
        size = 2.4,
        track = null,
        progress,
        class: className,
        ...restProps
    }: DotMorphProps = $props();

    let handle: MorphHandle | undefined;
</script>

<div
    bind:this={ref}
    data-tlxk="dot-morph"
    role="img"
    aria-label={label ??
        shapes.filter((shape) => typeof shape === 'string').join(', ')}
    {...restProps}
    class={cn(
        'font-heading relative aspect-[2/1] w-full font-extrabold',
        className,
    )}
>
    <canvas
        {@attach (canvas) => {
            handle = morph(canvas, {
                shapes,
                count,
                size,
                track,
                progress: untrack(() => progress),
            });

            return () => handle?.destroy();
        }}
        {@attach () => {
            if (progress !== undefined) {
                handle?.seek(progress);
            }
        }}
        class="absolute inset-0 size-full transition-[color] duration-[1ms] print:hidden"
    ></canvas>
</div>
