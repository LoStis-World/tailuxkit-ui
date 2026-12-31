<script module lang="ts">
    const NAMED_ENTITIES: Record<string, string> = {
        diams: '♦',
        hearts: '♥',
        clubs: '♣',
        spades: '♠',
        bull: '•',
        middot: '·',
        sdot: '⋅',
        mdash: '—',
        ndash: '–',
        star: '☆',
        starf: '★',
        deg: '°',
        hellip: '…',
    };

    function decodeEntities(input: string): string {
        if (!input.includes('&')) {
            return input;
        }

        return input.replace(
            /&(#x?[0-9a-f]+|[a-z]+);/gi,
            (match, body: string) => {
                if (body[0] === '#') {
                    const code =
                        body[1] === 'x' || body[1] === 'X'
                            ? parseInt(body.slice(2), 16)
                            : parseInt(body.slice(1), 10);

                    return Number.isFinite(code)
                        ? String.fromCodePoint(code)
                        : match;
                }

                return NAMED_ENTITIES[body.toLowerCase()] ?? match;
            },
        );
    }
</script>

<script lang="ts">
    import { observer } from '@/lib/observer.js';
    import type {
        TextcircleProps,
        TextcircleAnimation,
        TextcircleOptions,
    } from './index.js';

    let {
        ref = $bindable(null),
        class: classes,
        text,
        children,
        options,
        animation,
        ...restProps
    }: TextcircleProps = $props();

    const {
        circlesize = '250px',
        textTransform = 'uppercase',
        fontSize = '1em',
        fontWeight = 'normal',
        divider = '&diams;',
        dividerColor = 'currentColor',
        rotate,
    }: TextcircleOptions = $derived(options || {});

    const {
        duration,
        easing,
        delay,
        direction,
        count,
        animateInView = true,
        animateOnHover = false,
        stopAnimateOnHover = false,
        pauseButton = false,
        pauseLabel,
    }: TextcircleAnimation = $derived(animation || {});

    const div = $derived(decodeEntities(divider ?? '').trim());

    const textArray = $derived(
        div !== ''
            ? text
                  .flatMap((word) => [word, ' ', div, ' '])
                  .flatMap((entry) =>
                      entry === div ? [entry] : [...(entry || '')],
                  )
            : [...text.join('')],
    );

    function observeTextcircle(node: HTMLElement) {
        if (!animateInView || animateOnHover) {
            return;
        }

        const disconnect = observer({
            elements: node,
            once: false,
            callback: (target, isIntersecting) => {
                (target as HTMLElement).style.setProperty(
                    '--tc-play',
                    isIntersecting ? 'running' : 'paused',
                );
            },
        });

        return () => disconnect?.();
    }
</script>

<div
    {...restProps}
    bind:this={ref}
    style:--tc-size={circlesize}
    style:--tc-play={animateOnHover ? 'paused' : 'running'}
    data-tlxk="textcircle"
    class={[
        'group relative grid size-(--tc-size) place-content-center overflow-hidden',
        classes,
    ]}
    {@attach observeTextcircle}
>
    {#snippet char(rot: string, content: string, isDivider: boolean)}
        <span
            style:--tc-a={rot}
            class={[
                'absolute top-0 left-1/2 h-full w-[1em] -translate-x-1/2 rotate-(--tc-a) text-center leading-none',
                isDivider && 'text-(--tc-dc)',
            ]}
            aria-hidden="true"
        >
            {content}
        </span>
    {/snippet}

    <p
        style:--tc-fs={fontSize}
        style:--tc-fw={fontWeight}
        style:--tc-tt={textTransform}
        style:--tc-ro={rotate}
        style:--tc-du={duration}
        style:--tc-ti={easing}
        style:--tc-de={delay}
        style:--tc-di={direction}
        style:--tc-c={count}
        style:--tc-dc={dividerColor}
        data-tlxk="textcircle-ring"
        class={[
            'pointer-events-none relative m-0 size-(--tc-size) rounded-full p-0 text-center select-none col-start-1 row-start-1',
            'text-(length:--tc-fs) font-(--tc-fw) [text-transform:var(--tc-tt)]',
            (animateInView || animateOnHover) &&
                'motion-safe:animate-textcircle-spin',
            stopAnimateOnHover &&
                !animateOnHover &&
                'group-hover:[--tc-play:paused]',
            animateOnHover && 'group-hover:[--tc-play:running]',
            'group-has-[[data-textcircle-pause]:checked]:[--tc-play:paused]!',
        ]}
    >
        <span class="sr-only">{text.join(' ')}</span>
        {#each textArray as c, idx (idx)}
            {const rot = $derived(`${(1 / textArray.length) * idx}turn`)}
            {#if c === ' '}
                {@render char(rot, ' ', false)}
            {:else}
                {@render char(rot, c, c === div)}
            {/if}
        {/each}
    </p>

    {#if children}
        <div
            style:--tc-fs={fontSize}
            data-tlxk="textcircle-content"
            class="z-1 m-auto flex size-full max-h-[calc(var(--tc-size)-var(--tc-fs)*2.5)] max-w-[calc(var(--tc-size)-var(--tc-fs)*2.5)] items-center justify-center rounded-full col-start-1 row-start-1"
        >
            {@render children()}
        </div>
    {/if}
    {#if pauseButton && (animateInView || animateOnHover)}
        <label
            class="absolute right-2 bottom-2 z-20 grid size-8 cursor-pointer place-items-center rounded-full border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background has-focus-visible:ring-2 has-focus-visible:ring-ring motion-reduce:hidden [&_svg]:size-4"
        >
            <input
                type="checkbox"
                data-textcircle-pause
                aria-label={pauseLabel ?? 'Pause animation'}
                class="peer sr-only"
            />
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                class="peer-checked:hidden"
            >
                <path
                    d="M8 5v14M16 5v14"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                />
            </svg>
            <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                class="hidden peer-checked:block"
            >
                <path
                    d="M8 5.5v13l10.5-6.5z"
                    fill="currentColor"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linejoin="round"
                />
            </svg>
        </label>
    {/if}
</div>
