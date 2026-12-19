<script lang="ts">
    import { untrack } from 'svelte';
    import type { Attachment } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';
    import { setWiperPanelsContext } from './context.js';
    import type { WiperPanelsProps } from './index.js';

    let {
        ref = $bindable(null),
        value = $bindable(0),
        controls = 'both',
        hover = false,
        scroll = false,
        pivot = 'top',
        duration = 700,
        nextLabel = 'Show next',
        prevLabel = 'Show previous',
        class: className,
        children,
        ...restProps
    }: WiperPanelsProps = $props();

    let panels = $state<symbol[]>([]);
    let tracking = $state(false);
    let last = untrack(() => value);
    let step: 'forward' | 'back' | null = null;

    const change = $derived.by(() => {
        const from = last;
        const direction = step ?? (value >= from ? 'forward' : 'back');

        step = null;
        last = value;

        return { from, direction };
    });

    function go(direction: 'forward' | 'back') {
        if (panels.length < 2) {
            return;
        }

        step = direction;
        value =
            (value + (direction === 'forward' ? 1 : -1) + panels.length) %
            panels.length;
    }

    const next = () => go('forward');
    const prev = () => go('back');

    setWiperPanelsContext({
        register(id) {
            panels.push(id);

            return () => {
                panels = panels.filter((panel) => panel !== id);
            };
        },
        index(id) {
            return panels.indexOf(id);
        },
        state(id) {
            const index = panels.indexOf(id);

            if (scroll) {
                return !tracking || index === value ? 'active' : 'idle';
            }

            if (index === value) {
                return 'active';
            }

            return change.direction === 'back' && index === change.from
                ? 'leaving'
                : 'idle';
        },
    });

    const scrollTrack: Attachment<HTMLElement> = (node) => {
        if (
            !CSS.supports('animation-timeline', 'view()') ||
            matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        let scroller: HTMLElement | null = node.parentElement;

        while (
            scroller &&
            !/auto|scroll/.test(getComputedStyle(scroller).overflowY)
        ) {
            scroller = scroller.parentElement;
        }

        let frame = 0;

        const update = () => {
            frame = 0;

            const top = scroller ? scroller.getBoundingClientRect().top : 0;
            const height = scroller ? scroller.clientHeight : innerHeight;
            const rect = node.getBoundingClientRect();
            const progress = Math.min(
                1,
                Math.max(
                    0,
                    (top - rect.top) / Math.max(1, rect.height - height),
                ),
            );

            value = Math.round(progress * (panels.length - 1));
        };

        const onScroll = () => {
            frame ||= requestAnimationFrame(update);
        };

        tracking = true;
        update();
        document.addEventListener('scroll', onScroll, {
            capture: true,
            passive: true,
        });

        return () => {
            tracking = false;
            document.removeEventListener('scroll', onScroll, { capture: true });
            cancelAnimationFrame(frame);
        };
    };
</script>

<div
    bind:this={ref}
    data-tlxk="wiper-panels"
    data-pivot={pivot}
    data-trigger={scroll ? 'scroll' : 'click'}
    data-direction={change.direction}
    style:--wiper-duration="{duration}ms"
    style:--wiper-count={panels.length}
    onpointerenter={hover && !scroll ? next : undefined}
    {@attach scroll ? scrollTrack : undefined}
    {...restProps}
    class={cn('group/wiper relative isolate grid overflow-clip', className)}
>
    <div
        data-tlxk="wiper-panels-stage"
        aria-live={scroll ? undefined : 'polite'}
        class="contents"
    >
        {@render children?.()}
    </div>

    {#if !scroll && controls !== 'none' && panels.length > 1}
        <div
            data-tlxk="wiper-panels-controls"
            class={cn(
                'absolute right-4 bottom-4 z-30 flex gap-2',
                hover && 'not-has-focus-visible:sr-only',
            )}
        >
            {#if controls !== 'next'}
                <button
                    type="button"
                    data-tlxk="wiper-panels-prev"
                    aria-label={prevLabel}
                    onclick={prev}
                    class="grid size-10 place-items-center rounded-full border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors outline-none hover:bg-background focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        class="size-4"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    >
                        <path d="M15 6l-6 6 6 6" />
                    </svg>
                </button>
            {/if}
            {#if controls !== 'prev'}
                <button
                    type="button"
                    data-tlxk="wiper-panels-next"
                    aria-label={nextLabel}
                    onclick={next}
                    class="grid size-10 place-items-center rounded-full border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors outline-none hover:bg-background focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        class="size-4"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    >
                        <path d="M9 6l6 6-6 6" />
                    </svg>
                </button>
            {/if}
        </div>
    {/if}
</div>
