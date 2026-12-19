<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProximityTextProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        text: string;
        as?: 'span' | 'p' | 'div';
        weight?: number;
        near?: number;
        radius?: number;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';
    import { proximity } from './proximity.js';

    let {
        ref = $bindable(null),
        text,
        as = 'span',
        weight = 800,
        near = 200,
        radius = 180,
        class: className,
        ...restProps
    }: ProximityTextProps = $props();

    const reduced = useReducedMotion();
    const words = $derived(text.trim().split(/\s+/));

    function follow(node: HTMLElement) {
        if (!reduced.current) {
            return proximity(node, { weight, near, radius });
        }
    }
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="proximity-text"
    style:font-weight={weight}
    {...restProps}
    class={cn(className)}
>
    <span class="sr-only">{text}</span>
    {#key text}
        <span {@attach follow} aria-hidden="true" class="inline-block">
            {#each words as word, i (i)}
                {i > 0 ? ' ' : ''}<span class="inline-block whitespace-nowrap">
                    {#each [...word] as letter, j (j)}<span
                            data-letter
                            class="inline-flex justify-center transition-[font-weight] duration-200 ease-out"
                        >
                            {letter}
                        </span>{/each}
                </span>
            {/each}
        </span>
    {/key}
</svelte:element>
