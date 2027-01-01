<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import { tv } from 'tailwind-variants';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TextMotionEffect =
        | 'bar'
        | 'rise'
        | 'punch'
        | 'close'
        | 'drop'
        | 'focus'
        | 'wave'
        | 'echo'
        | 'fill';

    export type TextMotionTrigger = 'load' | 'view' | 'scroll';

    export type TextMotionProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        text: string;
        as?: 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4';
        effect?: TextMotionEffect;
        trigger?: TextMotionTrigger;
        by?: 'letters' | 'words';
        duration?: number;
        step?: number;
        delay?: number;
        barColor?: string;
    };

    const textMotion = tv({
        base: 'group/text-motion inline-block',
        variants: {
            effect: {
                bar: '[--text-motion-duration:1100ms] [--text-motion-ease:cubic-bezier(0.65,0,0.35,1)] [--text-motion:text-motion-bar]',
                rise: '[--text-motion:text-motion-rise]',
                punch: '[--text-motion-duration:450ms] [--text-motion-step:120ms] [--text-motion:text-motion-punch]',
                close: '[--text-motion-duration:900ms] [--text-motion-step:0ms] [--text-motion:text-motion-close]',
                drop: '[--text-motion-ease:linear(0,0.13_12%,0.5_24%,1_36%,0.83_44%,0.77_52%,0.83_60%,1_70%,0.95_77%,1_84%,0.99_92%,1)] [--text-motion-step:60ms] [--text-motion:text-motion-drop]',
                focus: '[--text-motion-step:110ms] [--text-motion:text-motion-focus]',
                wave: '[--text-motion-duration:1100ms] [--text-motion-ease:cubic-bezier(0.37,0,0.4,1)] [--text-motion-step:34ms] [--text-motion:text-motion-wave]',
                echo: '[--text-motion-duration:1300ms] [--text-motion-step:80ms] [--text-motion:text-motion-echo]',
                fill: 'relative [--text-motion-duration:2000ms] [--text-motion-ease:cubic-bezier(0.45,0.2,0.45,1)] [--text-motion:text-motion-fill]',
            },
        },
    });

    const TRAILS = [0.12, 0.24, 0.4];

    const LETTERS: TextMotionEffect[] = ['rise', 'close', 'drop', 'wave'];

    function splitLetters(word: string): string[] {
        if (typeof Intl !== 'undefined' && 'Segmenter' in Intl) {
            return Array.from(
                new Intl.Segmenter(undefined, {
                    granularity: 'grapheme',
                }).segment(word),
                (part) => part.segment,
            );
        }

        return [...word];
    }

    function splitText(text: string, letters: boolean) {
        let count = 0;
        const words = text
            .trim()
            .split(/\s+/)
            .map((word) => {
                const parts = letters ? splitLetters(word) : [word];

                return parts.map((part, i) => ({
                    text: part,
                    index: count++,
                    spread: i - (parts.length - 1) / 2,
                }));
            });

        return { words, count };
    }
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        text,
        as = 'span',
        effect = 'bar',
        trigger = 'view',
        by = 'letters',
        duration,
        step,
        delay,
        barColor,
        class: className,
        ...restProps
    }: TextMotionProps = $props();

    const split = $derived(
        splitText(text, by === 'letters' && LETTERS.includes(effect)),
    );

    function playInView(node: HTMLElement) {
        const native =
            trigger === 'load' ||
            (trigger === 'view' &&
                CSS.supports('animation-trigger', '--a play-forwards')) ||
            (trigger === 'scroll' &&
                CSS.supports('animation-timeline', 'view()'));

        if (native) {
            return;
        }

        node.dataset.state = 'wait';

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/observer.js').then(({ observer }) => {
            if (cancelled) {
                return;
            }

            stop = observer({
                elements: node,
                options: { threshold: 0.6 },
                callback: (_target, isIntersecting) => {
                    if (isIntersecting) {
                        node.dataset.state = 'play';
                    }
                },
            });
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    }
</script>

<svelte:element
    this={as}
    bind:this={ref}
    {@attach playInView}
    data-tlxk="text-motion"
    data-effect={effect}
    data-trigger={trigger}
    style:--text-motion-duration={duration === undefined
        ? undefined
        : `${duration}ms`}
    style:--text-motion-step={step === undefined ? undefined : `${step}ms`}
    style:--text-motion-delay={delay === undefined ? undefined : `${delay}ms`}
    style:--text-motion-bar={barColor}
    style:--parts={split.count}
    {...restProps}
    class={cn(textMotion({ effect }), className)}
>
    {#if effect === 'bar'}
        <span
            data-tlxk="text-motion-part"
            class="bg-[linear-gradient(var(--text-motion-bar,var(--primary))_0_100%),linear-gradient(currentColor_0_100%)] bg-size-[0_100%] [background-clip:border-box,text] bg-no-repeat box-decoration-clone"
        >
            {text}
        </span>
    {:else if effect === 'fill'}
        <span data-tlxk="text-motion-part">{text}</span>
        <span
            aria-hidden="true"
            data-tlxk="text-motion-part"
            class="absolute inset-0 opacity-0 select-none [--text-motion:text-motion-outline] [-webkit-text-fill-color:transparent] [-webkit-text-stroke:max(1px,0.018em)_currentColor]"
        >
            {text}
        </span>
    {:else if effect === 'echo'}
        <span class="sr-only">{text}</span>
        <span aria-hidden="true">
            {#each split.words as [word], i (i)}
                {i > 0 ? ' ' : ''}<span
                    class="relative inline-block whitespace-nowrap"
                >
                    {#each TRAILS as trail, copy (trail)}<span
                            data-tlxk="text-motion-part"
                            style:--part={word.index + 3 - copy}
                            style:--trail={trail}
                            class="absolute inset-0 opacity-0 select-none [--text-motion:text-motion-trail]"
                        >
                            {word.text}
                        </span>{/each}<span
                        data-tlxk="text-motion-part"
                        style:--part={word.index}
                        class="relative inline-block"
                    >
                        {word.text}
                    </span>
                </span>
            {/each}
        </span>
    {:else}
        <span class="sr-only">{text}</span>
        <span aria-hidden="true">
            {#each split.words as word, i (i)}
                {i > 0 ? ' ' : ''}<span
                    class="inline-block whitespace-nowrap group-data-[effect=drop]/text-motion:[clip-path:inset(-0.12em_-0.2em_-0.2em)] group-data-[effect=rise]/text-motion:[clip-path:inset(-0.1em_-0.2em_-0.12em)]"
                >
                    {#each word as part (part.index)}<span
                            data-tlxk="text-motion-part"
                            style:--part={part.index}
                            style:--spread={effect === 'close'
                                ? part.spread
                                : undefined}
                            class="inline-block"
                        >
                            {part.text}
                        </span>{/each}
                </span>
            {/each}
        </span>
    {/if}
</svelte:element>
