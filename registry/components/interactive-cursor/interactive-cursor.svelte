<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type * as InteractiveCursorModule from './interactive-cursor.svelte.js';
    import type {
        ActiveDataValue,
        InteractiveCursorOptions,
    } from './interactive-cursor.svelte.js';

    let moduleCache: Promise<typeof InteractiveCursorModule> | undefined;

    export type InteractiveCursorProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > &
        InteractiveCursorOptions & {
            breakpoint?: number;
            isActive?: boolean;
            activeDataValue?: ActiveDataValue;
            children?: Snippet;
        };
</script>

<script lang="ts">
    import { innerWidth } from 'svelte/reactivity/window';
    import { cn } from '@/lib/utils.js';
    import { useReducedMotion } from '@/hooks/use-reduced-motion.svelte.js';
    import type { InteractiveCursorHandle } from './interactive-cursor.svelte.js';

    let {
        ref = $bindable(null),
        area,
        scaleOnActive = [],
        defaultSize = 32,
        duration = 500,
        easing = 'linear',
        sizeDuration = duration,
        sizeEasing = easing,
        useDataElementRect = [],
        hideNativeCursor = false,
        breakpoint = 1024,
        class: className,
        isActive = $bindable(false),
        activeDataValue = $bindable({
            activeDataName: '',
            activeDataElement: null,
        }),
        children,
        ...restProps
    }: InteractiveCursorProps = $props();

    const reduced = useReducedMotion();

    const enabled = $derived(
        (innerWidth.current ?? 0) >= breakpoint && !reduced.current,
    );

    function cursor(node: HTMLElement) {
        if (!enabled) {
            return;
        }

        let current: InteractiveCursorHandle | undefined;
        let cancelled = false;

        moduleCache ??= import('./interactive-cursor.svelte.js');
        moduleCache.then(({ interactiveCursor }) => {
            if (cancelled) {
                return;
            }

            current = interactiveCursor(node, {
                area,
                defaultSize,
                scaleOnActive,
                duration,
                easing,
                sizeDuration,
                sizeEasing,
                useDataElementRect,
                hideNativeCursor,
                onChange: (active, value) => {
                    isActive = active;
                    activeDataValue = value;
                },
            });
            current.init();
        });

        return () => {
            cancelled = true;
            current?.destroy();
            isActive = false;
        };
    }
</script>

<div
    bind:this={ref}
    {@attach cursor}
    data-tlxk="interactive-cursor"
    data-active={isActive ? 'true' : undefined}
    aria-hidden="true"
    style:--interactive-cursor-size="{defaultSize}px"
    {...restProps}
    class={cn(
        'pointer-events-none invisible fixed top-0 left-0 z-100 size-(--interactive-cursor-size) opacity-0 motion-safe:transition-[opacity,visibility] motion-safe:duration-400',
        'data-[active=true]:visible data-[active=true]:opacity-100',
        className,
    )}
>
    {@render children?.()}
</div>
