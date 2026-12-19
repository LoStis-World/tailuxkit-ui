<script lang="ts" module>
    function scrollParent(node: Element): Element | null {
        let el = node.parentElement;

        while (el && el !== document.body && el !== document.documentElement) {
            const overflowY = getComputedStyle(el).overflowY;

            if (
                (overflowY === 'auto' || overflowY === 'scroll') &&
                el.scrollHeight > el.clientHeight
            ) {
                return el;
            }

            el = el.parentElement;
        }

        return null;
    }
</script>

<script lang="ts">
    import { onMount } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import type { ScrollTimelineHandle } from '@/lib/scroll-timeline.js';
    import { setScrollStepsContext } from './context.js';
    import type { ScrollStepsProps } from './index.js';

    let {
        ref = $bindable(null),
        stepHeight = '100vh',
        pinHeight = '100dvh',
        side = 'end',
        rail = true,
        onStep,
        class: className,
        children,
        ...restProps
    }: ScrollStepsProps = $props();

    let indexCounter = 0;
    let active = $state(0);
    let progress = $state(0);
    let stepCount = $state(1);
    let sceneEl = $state<HTMLElement>();

    const prefersReduce =
        typeof matchMedia === 'function' &&
        matchMedia('(prefers-reduced-motion: reduce)').matches;

    const railFill = $derived(
        Array.from({ length: stepCount }, (_, i) =>
            Math.max(0, Math.min(1, progress * stepCount - i)),
        ),
    );

    setScrollStepsContext({
        claimIndex: () => indexCounter++,
        active: () => active,
        progress: () => progress,
        reducedMotion: () => prefersReduce,
    });

    onMount(() => {
        stepCount = Math.max(1, indexCounter);

        let handle: ScrollTimelineHandle | undefined;
        let cancelled = false;

        import('@/lib/scroll-timeline.js').then(({ scrollTimeline }) => {
            if (cancelled || !sceneEl) {
                return;
            }

            handle = scrollTimeline(sceneEl, {
                steps: stepCount,
                range: 'contain',
                root: scrollParent(sceneEl),
                onProgress: (t) => (progress = t),
                onStep: (index) => {
                    active = index;
                    onStep?.(index);
                },
            });
        });

        return () => {
            cancelled = true;
            handle?.destroy();
        };
    });
</script>

<div
    bind:this={ref}
    data-tlxk="scroll-steps"
    {...restProps}
    class={cn('relative', className)}
>
    <div
        bind:this={sceneEl}
        data-tlxk="scroll-steps-scene"
        class="relative h-[calc(var(--scroll-steps-height)*var(--scroll-steps-count))] motion-reduce:h-auto"
        style:--scroll-steps-height={stepHeight}
        style:--scroll-steps-count={stepCount}
        style:--scroll-steps-pin={pinHeight}
    >
        <div
            data-side={side}
            class="group/pin sticky top-0 grid h-(--scroll-steps-pin) items-center gap-8 overflow-hidden has-data-[tlxk=scroll-steps-sticky]:grid-cols-2 motion-reduce:static motion-reduce:flex motion-reduce:h-auto motion-reduce:flex-col motion-reduce:gap-12 motion-reduce:overflow-visible"
        >
            {@render children()}

            {#if rail}
                <div
                    aria-hidden="true"
                    class="pointer-events-none absolute top-1/2 left-1/2 z-1 hidden -translate-x-1/2 -translate-y-1/2 flex-col gap-2.5 motion-safe:md:flex"
                >
                    {#each railFill as fill, i (i)}
                        <span
                            class="h-9 w-0.75 overflow-hidden rounded-full bg-foreground/15"
                        >
                            <span
                                class="block w-full rounded-full bg-primary motion-safe:transition-[height] motion-safe:duration-250 motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]"
                                style:height="{fill * 100}%"
                            ></span>
                        </span>
                    {/each}
                </div>
            {/if}
        </div>
    </div>

    <div class="sr-only" aria-live="polite">
        Step {Math.min(active + 1, stepCount)} of {stepCount}
    </div>
</div>
