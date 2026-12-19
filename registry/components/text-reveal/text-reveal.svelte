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
    data-flash={flash ? '' : undefined}
    style:--tr-den={Math.max(1, words.length - 1)}
    style:--tr-soft={softness}
    style:--tr-fill={fill}
    style:--tr-dim={dim}
    style:--tr-accent={accent}
    style:--tr-flash={flash}
    {...restProps}
    class={cn(className)}
>
    {#each words as word (word.i)}<span
            data-tr={word.accent ? 'accent' : 'word'}
            style:--tr-i={word.i}
        >
            {word.text}
        </span>{/each}
</svelte:element>
