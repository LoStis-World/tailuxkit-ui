<script lang="ts">
    import { onMount, type Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { Button } from '@/components/ui/button';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef, WithoutChildren } from '@/lib/utils.js';

    type Point = { x: number; y: number };

    const VIEW_W = 300;
    const VIEW_H = 100;

    let {
        ref = $bindable(null),
        paths = $bindable([]),
        strokeWidth = 2.5,
        strokeColor = 'currentColor',
        background,
        guide = true,
        disabled = false,
        readOnly = false,
        name,
        label = 'Signature',
        onDrawEnd,
        class: className,
        children,
        ...restProps
    }: WithoutChildren<WithElementRef<HTMLAttributes<HTMLDivElement>>> & {
        paths?: string[];
        strokeWidth?: number;
        strokeColor?: string;
        background?: string;
        guide?: boolean;
        disabled?: boolean;
        readOnly?: boolean;
        name?: string;
        label?: string;
        onDrawEnd?: (paths: string[]) => void;
        children?: Snippet<
            [{ clear: () => void; undo: () => void; isEmpty: boolean }]
        >;
    } = $props();

    let svgEl = $state<SVGSVGElement | null>(null);
    let live = $state<Point[]>([]);
    let drawing = $state(false);

    let buffer: Point[] = [];
    let frame = 0;

    function flush() {
        frame = 0;
        live = buffer.slice();
    }

    onMount(() => () => cancelAnimationFrame(frame));

    const isEmpty = $derived(paths.length === 0 && live.length === 0);
    const interactive = $derived(!disabled && !readOnly);

    function toPath(points: Point[]): string {
        if (points.length === 0) {
            return '';
        }

        if (points.length < 3) {
            return `M ${points[0].x} ${points[0].y} l 0.01 0`;
        }

        let d = `M ${points[0].x} ${points[0].y}`;

        for (let i = 1; i < points.length - 1; i++) {
            const { x, y } = points[i];
            const next = points[i + 1];
            d += ` Q ${x} ${y} ${(x + next.x) / 2} ${(y + next.y) / 2}`;
        }

        const last = points[points.length - 1];

        return `${d} L ${last.x} ${last.y}`;
    }

    function pointFrom(event: PointerEvent): Point {
        const rect = (
            event.currentTarget as SVGSVGElement
        ).getBoundingClientRect();

        return {
            x:
                rect.width > 0
                    ? ((event.clientX - rect.left) / rect.width) * VIEW_W
                    : 0,
            y:
                rect.height > 0
                    ? ((event.clientY - rect.top) / rect.height) * VIEW_H
                    : 0,
        };
    }

    function handleDown(event: PointerEvent) {
        if (!interactive || event.button !== 0) {
            return;
        }

        svgEl?.setPointerCapture(event.pointerId);
        drawing = true;
        buffer = [pointFrom(event)];
        live = buffer.slice();
    }

    function handleMove(event: PointerEvent) {
        if (!drawing) {
            return;
        }

        buffer.push(pointFrom(event));

        if (!frame) {
            frame = requestAnimationFrame(flush);
        }
    }

    function handleUp() {
        if (!drawing) {
            return;
        }

        drawing = false;
        cancelAnimationFrame(frame);
        frame = 0;

        if (buffer.length > 0) {
            paths.push(toPath(buffer));
            onDrawEnd?.(paths);
        }

        buffer = [];
        live = [];
    }

    function undo() {
        paths.pop();
        onDrawEnd?.(paths);
    }

    function clear() {
        paths.length = 0;
        live = [];
        onDrawEnd?.(paths);
    }

    const serialized = $derived.by(() => {
        if (paths.length === 0) {
            return '';
        }

        const fill = background
            ? `<rect width="100%" height="100%" fill="${background}"/>`
            : '';
        const strokes = paths
            .map(
                (d) =>
                    `<path d="${d}" fill="none" stroke="${strokeColor}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`,
            )
            .join('');

        return `data:image/svg+xml;utf8,${encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW_W} ${VIEW_H}">${fill}${strokes}</svg>`,
        )}`;
    });
</script>

<div
    bind:this={ref}
    data-tlxk="signature-pad"
    role="group"
    aria-label={label}
    aria-disabled={disabled ? 'true' : undefined}
    {...restProps}
    class={cn('flex flex-col gap-2', className)}
>
    <svg
        bind:this={svgEl}
        data-tlxk="signature-pad-canvas"
        viewBox="0 0 {VIEW_W} {VIEW_H}"
        preserveAspectRatio="none"
        role="img"
        aria-label={isEmpty ? 'Empty signature pad' : 'Signature'}
        onpointerdown={handleDown}
        onpointermove={handleMove}
        onpointerup={handleUp}
        onpointercancel={handleUp}
        onlostpointercapture={handleUp}
        class={cn(
            'aspect-3/1 w-full touch-none rounded-xl border bg-card',
            interactive && 'cursor-crosshair',
            disabled && 'opacity-50',
        )}
    >
        {#if guide}
            <line
                data-tlxk="signature-pad-guide"
                x1={VIEW_W * 0.06}
                y1={VIEW_H * 0.76}
                x2={VIEW_W * 0.94}
                y2={VIEW_H * 0.76}
                class="stroke-border"
                stroke-width={strokeWidth}
                stroke-dasharray="4 5"
                stroke-linecap="round"
                vector-effect="non-scaling-stroke"
            />
        {/if}

        {#each paths as d, i (i)}
            <path
                {d}
                fill="none"
                stroke={strokeColor}
                stroke-width={strokeWidth}
                stroke-linecap="round"
                stroke-linejoin="round"
                vector-effect="non-scaling-stroke"
            />
        {/each}

        {#if live.length > 0}
            <path
                d={toPath(live)}
                fill="none"
                stroke={strokeColor}
                stroke-width={strokeWidth}
                stroke-linecap="round"
                stroke-linejoin="round"
                vector-effect="non-scaling-stroke"
            />
        {/if}
    </svg>

    {#if children}
        {@render children({ clear, undo, isEmpty })}
    {:else if interactive}
        <div class="flex items-center justify-end gap-1">
            <Button
                type="button"
                variant="ghost"
                size="sm"
                onclick={undo}
                disabled={isEmpty}
            >
                Undo
            </Button>
            <Button
                type="button"
                variant="ghost"
                size="sm"
                onclick={clear}
                disabled={isEmpty}
            >
                Clear
            </Button>
        </div>
    {/if}

    {#if name}
        <input type="hidden" {name} value={serialized} />
    {/if}
</div>
