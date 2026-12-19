<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { ScrambleOptions } from './scramble.js';

    export type ScrambleTextProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > &
        ScrambleOptions & {
            text: string;
            as?: 'span' | 'p' | 'div';
            trigger?: 'view' | 'hover';
        };
</script>

<script lang="ts">
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { scramble } from './scramble.js';

    let {
        ref = $bindable(null),
        text,
        as = 'span',
        trigger = 'view',
        duration,
        speed,
        set,
        characters,
        from,
        keep,
        class: className,
        ...restProps
    }: ScrambleTextProps = $props();

    function play(node: HTMLElement) {
        let stop: (() => void) | undefined;

        const run = () => {
            stop?.();
            stop = scramble(node, {
                duration,
                speed,
                set,
                characters,
                from,
                keep,
            });
        };

        if (trigger === 'hover') {
            const target = node.closest<HTMLElement>('a, button') ?? node;
            const offs = [
                on(target, 'pointerenter', run),
                on(target, 'focus', run),
            ];

            return () => {
                offs.forEach((off) => off());
                stop?.();
            };
        }

        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    io.disconnect();
                    run();
                }
            },
            { threshold: 0.5 },
        );

        io.observe(node);

        return () => {
            io.disconnect();
            stop?.();
        };
    }
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="scramble-text"
    {...restProps}
    class={cn(className)}
>
    <span class="sr-only">{text}</span>
    {#key text}
        <span {@attach play} aria-hidden="true">
            {#each text.split(/\s+/) as word, i (i)}
                {i > 0 ? ' ' : ''}<span class="inline-block whitespace-nowrap">
                    {word}
                </span>
            {/each}
        </span>
    {/key}
</svelte:element>
