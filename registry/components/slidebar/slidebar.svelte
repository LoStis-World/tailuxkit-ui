<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { type VariantProps, tv } from 'tailwind-variants';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { SlidebarPosition } from './context.js';

    export const slidebar = tv({
        slots: {
            root: 'fixed z-50 flex min-h-0 flex-col bg-primary text-primary-foreground motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
            tab: 'absolute inline-flex bg-primary text-primary-foreground rounded-2xl motion-safe:transition-[translate] motion-safe:duration-300 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none before:pointer-events-none before:absolute before:-mr-px before:aspect-square before:h-1/2 before:bg-inherit after:pointer-events-none after:absolute after:aspect-square after:h-1/2 after:bg-inherit after:-ml-px',
            control:
                'inline-flex cursor-pointer items-center justify-center p-3.5 rounded-[inherit] outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        },
        variants: {
            position: {
                left: {
                    root: 'inset-y-0 left-0 w-max max-w-[90vw] rounded-r-2xl data-[open=false]:-translate-x-full',
                    tab: 'top-1/2 left-full rounded-l-none before:bottom-full before:left-0 before:[mask:radial-gradient(circle_farthest-side_at_top_right,#0000_98%,#000)] after:top-full after:left-0 after:[mask:radial-gradient(circle_farthest-side_at_bottom_right,#0000_98%,#000)]',
                },
                right: {
                    root: 'inset-y-0 right-0 w-max max-w-[90vw] rounded-l-2xl data-[open=false]:translate-x-full',
                    tab: 'top-1/2 right-full rounded-r-none before:bottom-full before:right-0 before:[mask:radial-gradient(circle_farthest-side_at_top_left,#0000_98%,#000)] after:top-full after:right-0 after:[mask:radial-gradient(circle_farthest-side_at_bottom_left,#0000_98%,#000)]',
                },
                top: {
                    root: 'inset-x-0 top-0 h-max max-h-[90vh] rounded-b-2xl data-[open=false]:-translate-y-full',
                    tab: 'top-full left-1/2 rounded-t-none before:top-0 before:right-full before:[mask:radial-gradient(circle_farthest-side_at_bottom_left,#0000_98%,#000)] after:top-0 after:left-full after:[mask:radial-gradient(circle_farthest-side_at_bottom_right,#0000_98%,#000)]',
                },
                bottom: {
                    root: 'inset-x-0 bottom-0 h-max max-h-[90vh] rounded-t-2xl data-[open=false]:translate-y-full',
                    tab: 'bottom-full left-1/2 rounded-b-none before:bottom-0 before:right-full before:[mask:radial-gradient(circle_farthest-side_at_top_left,#0000_98%,#000)] after:bottom-0 after:left-full after:[mask:radial-gradient(circle_farthest-side_at_top_right,#0000_98%,#000)]',
                },
            },
        },
        defaultVariants: { position: 'left' },
    });

    export type SlidebarVariantProps = VariantProps<typeof slidebar>;

    export type SlidebarProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        open?: boolean;
        onOpenChange?: (open: boolean) => void;
        position?: SlidebarPosition;
        follow?: boolean;
        range?: number;
        strength?: number;
        label?: string;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { useMousePosition } from '@/hooks/use-mouse-position.svelte.js';
    import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';
    import { setSlidebarContext } from './context.js';

    let {
        ref = $bindable(null),
        open = $bindable(false),
        onOpenChange,
        position = 'left',
        follow = true,
        range = 150,
        strength = 0.4,
        label = 'Menu',
        class: className,
        children,
        ...restProps
    }: SlidebarProps = $props();

    const mouse = useMousePosition();
    const reduced = useReducedMotion();

    const uid = $props.id();
    const panelId = `slidebar-panel-${uid}`;

    // svelte-ignore state_referenced_locally
    const styles = slidebar({ position });
    // svelte-ignore state_referenced_locally
    const vertical = position === 'left' || position === 'right';

    function setOpen(next: boolean) {
        if (next === open) {
            return;
        }

        open = next;
        onOpenChange?.(next);
    }

    const clamp = (value: number, extent: number) =>
        Math.max(-extent, Math.min(extent, value));

    let rest = 0;

    const pull = $derived.by(() => {
        if (open || !follow || reduced.current || !ref || !mouse.moved) {
            rest = 0;

            return { on: false, slide: 0 };
        }

        const box = ref.getBoundingClientRect();
        const perp =
            position === 'left'
                ? mouse.x - box.right
                : position === 'right'
                  ? box.left - mouse.x
                  : position === 'top'
                    ? mouse.y - box.bottom
                    : box.top - mouse.y;

        if (perp >= range) {
            rest = 0;

            return { on: false, slide: 0 };
        }

        const span = vertical ? box.height : box.width;
        const mid = vertical
            ? box.top + box.height / 2
            : box.left + box.width / 2;
        const pointerAlong = vertical ? mouse.y : mouse.x;

        const offset = pointerAlong - mid;
        const closeness = 1 - Math.max(0, perp) / range;
        const held = offset === 0 ? 0 : rest / offset;
        const pullFactor = Math.min(
            1,
            Math.max(strength + (1 - strength) * closeness, held),
        );

        rest = Math.round(clamp(offset * pullFactor, span * 0.42));

        return { on: true, slide: rest };
    });

    const near = $derived(pull.on);
    const drift = $derived(`calc(-50% + ${pull.slide}px)`);

    // svelte-ignore state_referenced_locally
    setSlidebarContext({
        position,
        panelId,
        label,
        open: () => open,
        near: () => near,
        drift: () => (vertical ? `0 ${drift}` : `${drift} 0`),
        toggle: () => setOpen(!open),
    });

    function dismiss(node: HTMLElement) {
        if (!open) {
            return;
        }

        const onPointer = (event: PointerEvent) => {
            if (!node.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setOpen(false);
            }
        };

        const offPointer = on(document, 'pointerdown', onPointer);
        const offKey = on(document, 'keydown', onKey);

        return () => {
            offPointer();
            offKey();
        };
    }
</script>

<aside
    bind:this={ref}
    {@attach dismiss}
    id={panelId}
    data-tlxk="slidebar"
    data-side={position}
    data-open={open ? 'true' : 'false'}
    aria-label={label}
    {...restProps}
    class={cn(styles.root(), className)}
>
    {@render children()}
</aside>
