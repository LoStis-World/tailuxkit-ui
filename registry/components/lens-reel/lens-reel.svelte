<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type {
        LensReelDirection,
        LensReelMode,
        LensReelOrientation,
    } from './context.js';

    export type LensReelPlay = 'always' | 'hover' | 'in-view';

    const svgImage = (body: string): string =>
        'data:image/svg+xml,' +
        encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" preserveAspectRatio="none">${body}</svg>`,
        );

    const edgeRamp = (edge: number): string =>
        Array.from({ length: 7 }, (_, step) => (edge * step) / 6)
            .flatMap((offset) => {
                const opacity = ((1 - offset / edge) ** 2).toFixed(3);

                return [
                    [offset, opacity],
                    [1 - offset, opacity],
                ];
            })
            .sort((a, b) => Number(a[0]) - Number(b[0]))
            .map(
                ([offset, opacity]) =>
                    `<stop offset="${offset}" stop-color="#fff" stop-opacity="${opacity}"/>`,
            )
            .join('');

    const lensPull = {
        horizontal: svgImage(
            '<linearGradient id="p" x2="0" y2="1"><stop stop-color="rgb(128,255,128)"/><stop offset="1" stop-color="rgb(128,0,128)"/></linearGradient><rect width="100" height="100" fill="url(#p)"/>',
        ),
        vertical: svgImage(
            '<linearGradient id="p"><stop stop-color="rgb(255,128,128)"/><stop offset="1" stop-color="rgb(0,128,128)"/></linearGradient><rect width="100" height="100" fill="url(#p)"/>',
        ),
    };

    const lensEdge = (orientation: LensReelOrientation, edge: number): string =>
        svgImage(
            `<linearGradient id="e"${orientation === 'vertical' ? ' x2="0" y2="1"' : ''}>${edgeRamp(edge)}</linearGradient><rect width="100" height="100" fill="url(#e)"/>`,
        );

    export type LensReelProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        mode?: LensReelMode;
        orientation?: LensReelOrientation;
        speed?: number;
        direction?: LensReelDirection;
        play?: LensReelPlay;
        pauseOnHover?: boolean;
        pauseButton?: boolean;
        pauseLabel?: string;
        gap?: number;
        bulge?: number;
        blur?: number;
        edge?: number;
        fringe?: number;
        loop?: boolean;
        label?: string;
        children: Snippet;
        controls?: Snippet;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';
    import { interval } from '@/lib/interval.js';
    import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';
    import { setLensReelContext } from './context.js';

    let {
        ref = $bindable(null),
        mode = 'glide',
        orientation = 'horizontal',
        speed,
        direction = 'forward',
        play = 'always',
        pauseOnHover = false,
        pauseButton = false,
        pauseLabel = 'Pause animation',
        gap = 16,
        bulge = 64,
        blur = 4,
        edge = 0.3,
        fringe = 6,
        loop = false,
        label,
        class: className,
        children,
        controls,
        ...restProps
    }: LensReelProps = $props();

    const uid = $props.id();

    let ids = $state<number[]>([]);
    let nextId = 0;
    let active = $state(0);
    let hovering = $state(false);
    let focused = $state(false);
    let inView = $state(false);
    let paused = $state(false);

    const motion = useReducedMotion();
    const resolvedSpeed = $derived(speed ?? (mode === 'glide' ? 30 : 0));
    const waiting = $derived(play === 'in-view' && !inView);
    const canPrev = $derived(loop || active > 0);
    const canNext = $derived(loop || active < ids.length - 1);

    const running = $derived.by(() => {
        if (
            mode !== 'step' ||
            resolvedSpeed <= 0 ||
            motion.current ||
            focused ||
            paused ||
            waiting
        ) {
            return false;
        }

        if (play === 'hover') {
            return hovering;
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

    setLensReelContext({
        get mode() {
            return mode;
        },
        get loop() {
            return loop;
        },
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

        const step = direction === 'backward' ? prev : next;
        const auto = interval(step, resolvedSpeed * 1000);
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
                    inView = isIntersecting;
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
    data-tlxk="lens-reel"
    data-mode={mode}
    data-orientation={orientation}
    role={mode === 'step' ? 'region' : label ? 'group' : undefined}
    aria-roledescription={mode === 'step' ? 'carousel' : undefined}
    aria-label={label ?? (mode === 'step' ? 'Lens reel' : undefined)}
    onpointerenter={() => (hovering = true)}
    onpointerleave={() => (hovering = false)}
    onfocusin={(event) =>
        (focused = !(event.target as HTMLElement).hasAttribute(
            'data-lens-reel-pause',
        ))}
    onfocusout={() => (focused = false)}
    style:--lr-count={ids.length}
    style:--lens-reel-active={mode === 'step' ? active : undefined}
    style:--lens-reel-gap="{gap}px"
    style:--lens-reel-bulge="{bulge}px"
    style:--lens-reel-speed="{resolvedSpeed}s"
    style:--lens-reel-direction={direction === 'backward'
        ? 'reverse'
        : undefined}
    style:--lens-reel-play={waiting ? 'paused' : undefined}
    {...restProps}
    class={cn(
        'group/lens-reel relative isolate data-[mode=glide]:[--lens-reel-active:calc(var(--lens-reel-progress,0)*max(1,var(--lr-count,1)))] supports-[scale:mod(3,2)]:grid has-[[data-lens-reel-pause]:checked]:[--lens-reel-play:paused]!',
        play === 'hover' &&
            '[--lens-reel-play:paused] hover:[--lens-reel-play:running]',
        pauseOnHover && play !== 'hover' && 'hover:[--lens-reel-play:paused]',
        className,
    )}
>
    <svg aria-hidden="true" width="0" height="0" class="absolute">
        <filter
            id="lens-reel-{uid}"
            x="0"
            y="0"
            width="1"
            height="1"
            color-interpolation-filters="sRGB"
        >
            <feImage
                href={lensPull[orientation]}
                preserveAspectRatio="none"
                x="0"
                y="0"
                width="100%"
                height="100%"
                result="pull"
            />
            <feImage
                href={lensEdge(
                    orientation,
                    Math.min(0.5, Math.max(0.05, edge)),
                )}
                preserveAspectRatio="none"
                x="0"
                y="0"
                width="100%"
                height="100%"
                result="edge"
            />
            <feFlood flood-color="rgb(128,128,128)" result="neutral" />
            <feComposite in="pull" in2="edge" operator="in" result="bend" />
            <feMerge result="map">
                <feMergeNode in="neutral" />
                <feMergeNode in="bend" />
            </feMerge>
            <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                scale={bulge}
                xChannelSelector="R"
                yChannelSelector="G"
                result="shift-red"
            />
            <feColorMatrix
                in="shift-red"
                type="matrix"
                values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"
                result="red"
            />
            <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                scale={bulge + fringe}
                xChannelSelector="R"
                yChannelSelector="G"
                result="shift-green"
            />
            <feColorMatrix
                in="shift-green"
                type="matrix"
                values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0"
                result="green"
            />
            <feDisplacementMap
                in="SourceGraphic"
                in2="map"
                scale={bulge + fringe * 2}
                xChannelSelector="R"
                yChannelSelector="G"
                result="shift-blue"
            />
            <feColorMatrix
                in="shift-blue"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0"
                result="blue"
            />
            <feComposite
                in="red"
                in2="green"
                operator="arithmetic"
                k2="1"
                k3="1"
                result="red-green"
            />
            <feComposite
                in="red-green"
                in2="blue"
                operator="arithmetic"
                k2="1"
                k3="1"
                result="split"
            />
            <feGaussianBlur in="split" stdDeviation={blur} result="soft" />
            <feComposite
                in="soft"
                in2="edge"
                operator="in"
                result="soft-edge"
            />
            <feMerge>
                <feMergeNode in="split" />
                <feMergeNode in="soft-edge" />
            </feMerge>
        </filter>
    </svg>
    <div
        data-tlxk="lens-reel-track"
        style:--lr-lens="url(#lens-reel-{uid})"
        class={cn(
            'supports-[scale:mod(3,2)]:grid supports-[scale:mod(3,2)]:place-items-center supports-[scale:mod(3,2)]:overflow-clip supports-[scale:mod(3,2)]:filter-(--lr-lens) supports-[scale:mod(3,2)]:py-[calc(var(--lens-reel-bulge,64px)/2_+_1rem)]',
            'group-data-[orientation=vertical]/lens-reel:supports-[scale:mod(3,2)]:px-[calc(var(--lens-reel-bulge,64px)/2_+_1rem)] group-data-[orientation=vertical]/lens-reel:supports-[scale:mod(3,2)]:py-0',
            'not-supports-[scale:mod(3,2)]:flex not-supports-[scale:mod(3,2)]:snap-x not-supports-[scale:mod(3,2)]:snap-mandatory not-supports-[scale:mod(3,2)]:gap-(--lens-reel-gap) not-supports-[scale:mod(3,2)]:overflow-x-auto',
            'group-data-[orientation=vertical]/lens-reel:not-supports-[scale:mod(3,2)]:h-full group-data-[orientation=vertical]/lens-reel:not-supports-[scale:mod(3,2)]:snap-y group-data-[orientation=vertical]/lens-reel:not-supports-[scale:mod(3,2)]:flex-col group-data-[orientation=vertical]/lens-reel:not-supports-[scale:mod(3,2)]:overflow-x-hidden group-data-[orientation=vertical]/lens-reel:not-supports-[scale:mod(3,2)]:overflow-y-auto',
        )}
    >
        {@render children()}
    </div>
    {@render controls?.()}
    {#if pauseButton && (mode === 'glide' || resolvedSpeed > 0)}
        <label
            class="not-supports-[scale:mod(3,2)]:hidden absolute right-2 bottom-2 z-20 grid size-8 cursor-pointer place-items-center rounded-full border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors hover:bg-background has-focus-visible:ring-2 has-focus-visible:ring-ring motion-reduce:hidden [&_svg]:size-4"
        >
            <input
                type="checkbox"
                data-lens-reel-pause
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
