<script lang="ts" module>
    import type { HTMLButtonAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PullCordProps = WithElementRef<HTMLButtonAttributes> & {
        checked?: boolean;
        onCheckedChange?: (checked: boolean) => void;
        reach?: number;
        'aria-label': string;
    };
</script>

<script lang="ts">
    import { Spring } from 'svelte/motion';
    import { cn } from '@/lib/utils.js';
    import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';

    let {
        ref = $bindable(null),
        checked = $bindable(false),
        onCheckedChange,
        reach = 56,
        onclick,
        class: className,
        ...restProps
    }: PullCordProps = $props();

    const reduced = useReducedMotion();
    const pull = new Spring(0, { stiffness: 0.12, damping: 0.32 });
    const angle = new Spring(0, { stiffness: 0.03, damping: 0.12 });

    let start: { x: number; y: number; length: number } | null = null;
    let dragged = false;

    function toggle() {
        checked = !checked;
        onCheckedChange?.(checked);
    }

    function grab(event: PointerEvent & { currentTarget: HTMLButtonElement }) {
        if (event.button !== 0) {
            return;
        }

        event.currentTarget.setPointerCapture(event.pointerId);
        start = {
            x: event.clientX,
            y: event.clientY,
            length: event.currentTarget.offsetHeight,
        };
        dragged = false;
    }

    function drag(event: PointerEvent) {
        if (!start) {
            return;
        }

        const x = event.clientX - start.x;
        const y = event.clientY - start.y;

        dragged ||= Math.hypot(x, y) > 4;

        if (!dragged) {
            return;
        }

        const length = start.length + Math.max(y, 0);
        const lean = (-Math.atan2(x, length) * 180) / Math.PI;

        pull.set(Math.min(Math.max(y, 0), reach), { instant: true });
        angle.set(reduced.current ? 0 : Math.max(-25, Math.min(25, lean)), {
            instant: true,
        });
    }

    function drop() {
        if (!start) {
            return;
        }

        start = null;

        if (dragged && pull.current > reach * 0.6) {
            toggle();
        }

        pull.set(0, { instant: reduced.current });
        angle.set(0, { instant: reduced.current });
    }

    function click(event: MouseEvent & { currentTarget: HTMLButtonElement }) {
        onclick?.(event);

        if (dragged && event.detail !== 0) {
            dragged = false;

            return;
        }

        if (event.defaultPrevented) {
            return;
        }

        toggle();

        if (!reduced.current) {
            pull.set(reach * 0.6, { instant: true });
            pull.target = 0;
        }
    }
</script>

<button
    type="button"
    bind:this={ref}
    role="switch"
    aria-checked={checked}
    data-tlxk="pull-cord"
    data-checked={checked ? '' : undefined}
    {...restProps}
    onpointerdown={grab}
    onpointermove={drag}
    onpointerup={drop}
    onpointercancel={drop}
    onclick={click}
    style:--pull="{pull.current}px"
    style:rotate="{angle.current}deg"
    class={cn(
        'relative h-36 w-11 origin-top cursor-grab touch-none text-foreground outline-none select-none active:cursor-grabbing disabled:pointer-events-none disabled:opacity-50',
        'before:absolute before:top-0 before:left-1/2 before:h-[calc(100%-2.25rem+var(--pull))] before:w-0.5 before:-translate-x-1/2 before:bg-[repeating-linear-gradient(currentColor_0_3px,transparent_3px_5px)] before:opacity-60',
        'after:absolute after:bottom-0 after:left-1/2 after:h-9 after:w-5 after:-translate-x-1/2 after:translate-y-(--pull) after:rounded-t-md after:rounded-b-full after:border after:border-foreground/50 after:bg-muted after:shadow-sm after:ring-ring/50 focus-visible:after:ring-[3px] data-checked:after:border-primary data-checked:after:bg-primary',
        className,
    )}
></button>
