<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button, type ButtonProps } from '@/components/ui/button';
    import type { BackToTopProps } from './index.js';

    const R = 18;
    const CIRC = 2 * Math.PI * R;

    let {
        ref = $bindable(null),
        look = 'icon',
        range = 240,
        progress = false,
        scroller = 'root',
        label = 'To top',
        variant = look === 'rail' ? 'ghost' : 'secondary',
        size = look === 'rail' ? 'default' : 'icon',
        class: className,
        style: styleProp,
        onclick,
        children,
        ...restProps
    }: BackToTopProps = $props();

    // svelte-ignore state_referenced_locally
    const [revealStart, revealEnd] = Array.isArray(range)
        ? range
        : [range, range + 100];

    // svelte-ignore state_referenced_locally
    const timeline =
        scroller === 'nearest' ? 'scroll(nearest)' : 'scroll(root)';

    // svelte-ignore state_referenced_locally
    const position =
        scroller === 'nearest'
            ? 'sticky bottom-6 ml-auto'
            : 'fixed right-6 bottom-6';

    // svelte-ignore state_referenced_locally
    const styleAttr = [
        styleProp,
        `animation-timeline: ${timeline}`,
        `animation-range: ${revealStart}px ${revealEnd}px`,
    ]
        .filter(Boolean)
        .join('; ');

    function scrollFallback(node: HTMLElement) {
        if (CSS.supports('animation-timeline', 'scroll()')) {
            return;
        }

        let teardown: (() => void) | undefined;
        let cancelled = false;

        import('./back-to-top.svelte.js').then(({ backToTopFallback }) => {
            if (!cancelled) {
                teardown = backToTopFallback(node, { scroller, revealStart });
            }
        });

        return () => {
            cancelled = true;
            teardown?.();
        };
    }

    function handleClick(event: MouseEvent) {
        event.preventDefault();

        const host =
            scroller === 'root' || !(ref instanceof HTMLElement)
                ? window
                : (findScrollHost(ref) ?? window);
        const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

        host.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
        onclick?.(
            event as MouseEvent & {
                currentTarget: EventTarget & HTMLAnchorElement;
            },
        );
    }

    function findScrollHost(el: HTMLElement): HTMLElement | Window {
        let node = el.parentElement;

        while (node) {
            const overflowY = getComputedStyle(node).overflowY;

            if (
                (overflowY === 'auto' || overflowY === 'scroll') &&
                node.scrollHeight > node.clientHeight
            ) {
                return node;
            }

            node = node.parentElement;
        }

        return window;
    }
</script>

<Button
    bind:ref
    {@attach scrollFallback}
    {variant}
    {size}
    href="#top"
    aria-label={look === 'rail' ? undefined : label}
    data-tlxk="back-to-top"
    {...restProps as ButtonProps}
    onclick={handleClick}
    class={cn(
        'back-to-top z-50',
        position,
        look === 'rail' &&
            'h-auto flex-col gap-2 rounded-full px-1.5 py-3 text-muted-foreground backdrop-blur-sm hover:bg-transparent hover:text-foreground',
        className,
    )}
    style={styleAttr}
>
    {#if look === 'rail'}
        {#if children}
            {@render children()}
        {:else}
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                class="size-4"
            >
                <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
        {/if}
        <span
            class="text-[0.6875rem] tracking-[0.2em] uppercase select-none [writing-mode:vertical-lr]"
        >
            {label}
        </span>
        {#if progress}
            <span
                aria-hidden="true"
                class="relative h-16 w-0.5 overflow-clip rounded-full bg-current/20"
            >
                <span
                    style:animation-timeline={timeline}
                    class="back-to-top-rail absolute inset-0 origin-top bg-current"
                ></span>
            </span>
        {/if}
    {:else}
        {#if progress}
            <svg
                viewBox="0 0 {2 * R + 6} {2 * R + 6}"
                fill="none"
                aria-hidden="true"
                class="absolute inset-0 size-full -rotate-90"
            >
                <circle
                    cx={R + 3}
                    cy={R + 3}
                    r={R}
                    stroke="currentColor"
                    stroke-width="2"
                    class="opacity-20"
                />
                <circle
                    cx={R + 3}
                    cy={R + 3}
                    r={R}
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-dasharray={CIRC}
                    style:--btt-circumference={CIRC}
                    style:animation-timeline={timeline}
                    class="back-to-top-ring"
                />
            </svg>
        {/if}

        {#if children}
            {@render children()}
        {:else}
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <path d="m18 15-6-6-6 6" />
            </svg>
        {/if}
    {/if}
</Button>
