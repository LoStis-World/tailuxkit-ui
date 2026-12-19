<script module lang="ts">
    const DUPLICATE_POSITION = {
        up: 'after:left-0 after:top-[calc(100%+1px)]',
        down: 'after:left-0 after:bottom-[calc(100%+1px)]',
        left: 'after:top-0 after:left-[calc(100%+1px)]',
        right: 'after:top-0 after:right-[calc(100%+1px)]',
    } as const;

    const TRANSFORM = {
        hover: {
            up: 'group-hover:-translate-y-[calc(100%+1px)]',
            down: 'group-hover:translate-y-[calc(100%+1px)]',
            left: 'group-hover:-translate-x-[calc(100%+1px)]',
            right: 'group-hover:translate-x-[calc(100%+1px)]',
        },
        manual: {
            up: 'group-data-[state=active]:-translate-y-[calc(100%+1px)]',
            down: 'group-data-[state=active]:translate-y-[calc(100%+1px)]',
            left: 'group-data-[state=active]:-translate-x-[calc(100%+1px)]',
            right: 'group-data-[state=active]:translate-x-[calc(100%+1px)]',
        },
    } as const;

    const hasSegmenter = typeof Intl !== 'undefined' && 'Segmenter' in Intl;

    function splitLetters(text: string): string[] {
        if (hasSegmenter) {
            const segmenter = new Intl.Segmenter(undefined, {
                granularity: 'grapheme',
            });

            return Array.from(segmenter.segment(text), (s) => s.segment);
        }

        return [...text];
    }
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { FliptextProps } from './index.js';

    let {
        as = 'span',
        class: className,
        text,
        direction = 'up',
        trigger = 'hover',
        active = $bindable(false),
        animated = true,
        ref = $bindable(null),
        letterClasses,
        flipTransition,
        ...restProps
    }: FliptextProps = $props();
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="fliptext"
    class={cn('group inline-flex self-start', className)}
    aria-label={text}
    data-state={trigger === 'manual'
        ? active
            ? 'active'
            : 'inactive'
        : undefined}
    {...restProps}
>
    {#if !animated}
        {text}
    {:else}
        {#each splitLetters(text) as letter, idx (idx)}
            {#if letter === ' '}
                &nbsp;
            {:else}
                <span
                    class="relative inline-block overflow-clip"
                    aria-hidden="true"
                >
                    <span
                        style:--letterDelay="{(idx + 1) *
                            (flipTransition?.delay ?? 30)}ms"
                        style:--letterDuration={typeof flipTransition?.duration ===
                        'number'
                            ? flipTransition.duration + 'ms'
                            : (flipTransition?.duration ?? '150ms')}
                        style:--letterEasing={flipTransition?.easing ??
                            'cubic-bezier(0.16, 1, 0.3, 1)'}
                        class={cn(
                            'relative inline-block translate-y-0 transition-transform pointer-events-none motion-reduce:transition-none',
                            'duration-(--letterDuration) delay-(--letterDelay) ease-(--letterEasing)',
                            'after:absolute after:content-[attr(data-letter)]',
                            DUPLICATE_POSITION[direction],
                            TRANSFORM[trigger][direction],
                            typeof letterClasses === 'function'
                                ? letterClasses(letter, idx)
                                : letterClasses,
                        )}
                        data-letter={letter}
                    >
                        {letter}
                    </span>
                </span>
            {/if}
        {/each}
    {/if}
</svelte:element>
