<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { CoverflowDirection, CoverflowMode } from './context.js';

    export type CoverflowPlay = 'always' | 'hover' | 'in-view';

    export type CoverflowProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        mode?: CoverflowMode;
        speed?: number;
        direction?: CoverflowDirection;
        play?: CoverflowPlay;
        pauseOnHover?: boolean;
        pauseButton?: boolean;
        pauseLabel?: string;
        perspective?: number;
        spacing?: string;
        depth?: string;
        angle?: number;
        visible?: number;
        loop?: boolean;
        label?: string;
        children: Snippet;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';
    import { interval } from '@/lib/interval.js';
    import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';
    import { setCoverflowContext } from './context.js';

    let {
        ref = $bindable(null),
        mode = 'glide',
        speed,
        direction = 'cw',
        play = 'always',
        pauseOnHover = false,
        pauseButton = false,
        pauseLabel = 'Pause animation',
        perspective = 1200,
        spacing = '55%',
        depth = '10rem',
        angle = 45,
        visible = 2,
        loop = false,
        label,
        class: className,
        children,
        ...restProps
    }: CoverflowProps = $props();

    let ids = $state<number[]>([]);
    let nextId = 0;
    let active = $state(0);
    let hovering = $state(false);
    let focused = $state(false);
    let offscreen = $state(false);
    let paused = $state(false);

    const motion = useReducedMotion();
    const resolvedSpeed = $derived(speed ?? (mode === 'glide' ? 24 : 0));
    const canPrev = $derived(loop || active > 0);
    const canNext = $derived(loop || active < ids.length - 1);

    const running = $derived.by(() => {
        if (
            mode !== 'step' ||
            resolvedSpeed <= 0 ||
            motion.current ||
            focused ||
            paused
        ) {
            return false;
        }

        if (play === 'hover') {
            return hovering;
        }

        if (play === 'in-view' && offscreen) {
            return false;
        }

        return !(pauseOnHover && hovering);
    });

    function next(): void {
        if (ids.length === 0 || (!loop && active >= ids.length - 1)) {
            return;
        }

        active += 1;
    }

    function prev(): void {
        if (ids.length === 0 || (!loop && active <= 0)) {
            return;
        }

        active -= 1;
    }

    function goto(index: number): void {
        const count = ids.length;

        if (count === 0) {
            return;
        }

        if (!loop) {
            active = Math.max(0, Math.min(count - 1, index));

            return;
        }

        const current = ((active % count) + count) % count;
        let diff = index - current;

        if (diff > count / 2) {
            diff -= count;
        }

        if (diff < -count / 2) {
            diff += count;
        }

        active += diff;
    }

    setCoverflowContext({
        get mode() {
            return mode;
        },
        get loop() {
            return loop;
        },
        reduced: () => motion.current,
        count: () => ids.length,
        active: () => active,
        canPrev: () => canPrev,
        canNext: () => canNext,
        register: () => {
            const id = nextId++;
            ids = [...ids, id];

            return id;
        },
        unregister: (id) => {
            ids = ids.filter((entry) => entry !== id);
        },
        position: (id) => ids.indexOf(id),
        prev,
        next,
        goto,
    });

    $effect(() => {
        if (!running) {
            return;
        }

        const auto = interval(next, resolvedSpeed * 1000);
        auto.start();

        return auto.stop;
    });

    const watchViewport: Attachment<HTMLElement> = (node) => {
        if (play !== 'in-view') {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/observer.js').then(({ observer }) => {
            if (cancelled) {
                return;
            }

            stop = observer({
                elements: node,
                once: false,
                callback: (_target, isIntersecting) => {
                    offscreen = !isIntersecting;
                },
            });
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    };
</script>

<div
    bind:this={ref}
    {@attach watchViewport}
    data-tlxk="coverflow"
    data-mode={mode}
    role={mode === 'step' ? 'region' : label ? 'group' : undefined}
    aria-roledescription={mode === 'step' ? 'carousel' : undefined}
    aria-label={label ?? (mode === 'step' ? 'Coverflow' : undefined)}
    onpointerenter={() => (hovering = true)}
    onpointerleave={() => (hovering = false)}
    onfocusin={(event) =>
        (focused = !(event.target as HTMLElement).hasAttribute(
            'data-coverflow-pause',
        ))}
    onfocusout={() => (focused = false)}
    style:--cf-count={ids.length}
    style:--coverflow-active={mode === 'step' ? active : undefined}
    style:--coverflow-perspective="{perspective}px"
    style:--coverflow-spacing={spacing}
    style:--coverflow-depth={depth}
    style:--coverflow-angle="{angle}deg"
    style:--coverflow-visible={visible}
    style:--coverflow-speed="{resolvedSpeed}s"
    style:--coverflow-direction={direction === 'ccw' ? 'reverse' : undefined}
    style:--coverflow-play={play === 'in-view' && offscreen
        ? 'paused'
        : undefined}
    {...restProps}
    class={cn(
        'relative isolate grid place-items-center perspective-(--coverflow-perspective) data-[mode=glide]:[--coverflow-active:calc(var(--coverflow-progress,0)*max(1,var(--cf-count,1)))] has-[[data-coverflow-pause]:checked]:[--coverflow-play:paused]!',
        play === 'hover' &&
            '[--coverflow-play:paused] hover:[--coverflow-play:running]',
        pauseOnHover && play !== 'hover' && 'hover:[--coverflow-play:paused]',
        className,
    )}
>
    <div class="grid grid-cols-[1fr] place-items-center transform-3d">
        {@render children()}
    </div>
    {#if pauseButton && (mode === 'glide' || resolvedSpeed > 0)}
        <label
            class="absolute right-2 bottom-2 z-20 grid size-8 cursor-pointer place-items-center rounded-full border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background has-focus-visible:ring-2 has-focus-visible:ring-ring motion-reduce:hidden [&_svg]:size-4"
        >
            <input
                type="checkbox"
                data-coverflow-pause
                bind:checked={paused}
                aria-label={pauseLabel}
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
