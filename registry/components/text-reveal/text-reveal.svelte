<script lang="ts">
    import { onMount } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import type { TextRevealProps } from './index.js';

    let {
        as = 'p',
        text,
        fill,
        dim,
        accent,
        flash,
        softness = 0.13,
        fallback = true,
        ref = $bindable(null),
        class: className,
        ...restProps
    }: TextRevealProps = $props();

    const words = $derived.by(() => {
        const segments: { text: string; accent: boolean }[] = [];
        let isAccent = false;

        for (const chunk of text.split('_')) {
            if (chunk !== '') {
                segments.push({ text: chunk, accent: isAccent });
            }

            isAccent = !isAccent;
        }

        const out: { text: string; accent: boolean; i: number }[] = [];
        let pending = '';
        let pendingAccent = false;
        let i = 0;

        const flush = (trailing: string) => {
            if (pending !== '') {
                out.push({
                    text: pending + trailing,
                    accent: pendingAccent,
                    i: i++,
                });
                pending = '';
            }
        };

        for (const segment of segments) {
            for (const part of segment.text.split(/(\s+)/)) {
                if (part === '') {
                    continue;
                }

                if (/^\s+$/.test(part)) {
                    flush(part);
                } else {
                    if (pending === '') {
                        pendingAccent = segment.accent;
                    }

                    pending += part;
                }
            }
        }

        flush('');

        return out;
    });

    onMount(() => {
        const reduced =
            typeof matchMedia === 'function' &&
            matchMedia('(prefers-reduced-motion: reduce)').matches;
        const native =
            typeof CSS !== 'undefined' &&
            CSS.supports('animation-timeline', 'view()');

        if (!fallback || !ref || reduced || native) {
            return;
        }

        const el = ref;
        let handle: { destroy: () => void } | undefined;
        let cancelled = false;

        import('@/lib/scroll-timeline.js').then(({ scrollTimeline }) => {
            if (cancelled) {
                return;
            }

            handle = scrollTimeline(el, {
                range: 'cover',
                onProgress: (t) => {
                    const swept = Math.max(0, Math.min(1, (t - 0.12) / 0.6));
                    el.style.setProperty('--tr-sweep', String(swept));
                },
            });
        });

        return () => {
            cancelled = true;
            handle?.destroy();
        };
    });
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="text-reveal"
    style:--tr-den={Math.max(1, words.length - 1)}
    style:--tr-soft={softness}
    style:--tr-fill={fill}
    style:--tr-dim={dim}
    style:--tr-accent={accent}
    style:--tr-flash={flash}
    {...restProps}
    class={cn(
        '[--tr-accent:var(--tr-fill)] [--tr-dim:color-mix(in_oklab,currentColor_62%,transparent)] [--tr-fill:currentColor]',
        '*:[--tr-at:calc(var(--tr-i)/var(--tr-den))] *:[--tr-lit:clamp(0,calc((var(--tr-sweep)*(1_+_var(--tr-soft))_-_var(--tr-at))/var(--tr-soft)),1)] *:data-[tr=accent]:[--tr-piece:var(--tr-accent)]',
        '*:text-[color-mix(in_oklab,var(--tr-piece,var(--tr-fill))_calc(var(--tr-lit)*100%),var(--tr-dim))]',
        flash &&
            '*:text-[color-mix(in_oklab,var(--tr-flash)_calc(var(--tr-lit)*(1_-_var(--tr-lit))*400%),color-mix(in_oklab,var(--tr-piece,var(--tr-fill))_calc(var(--tr-lit)*100%),var(--tr-dim)))]',
        className,
    )}
>
    {#each words as word (word.i)}<span
            data-tr={word.accent ? 'accent' : 'word'}
            style:--tr-i={word.i}
        >
            {word.text}
        </span>{/each}
</svelte:element>
