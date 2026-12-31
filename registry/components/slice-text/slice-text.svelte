<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { SliceTextProps } from './index.js';

    let {
        as = 'span',
        class: className,
        text,
        trigger = 'hover',
        cut = 'diagonal',
        active = $bindable(false),
        topX = '-0.12em',
        topY = '0.06em',
        bottomX = '0.12em',
        bottomY = '0.06em',
        easing = 'cubic-bezier(0.16,1,0.3,1)',
        ref = $bindable(null),
        children,
        ...restProps
    }: SliceTextProps = $props();

    const SLICE = {
        hover: {
            top: 'hover:before:translate-x-(--top-x) hover:before:-translate-y-(--top-y)',
            bottom: 'hover:after:translate-x-(--bottom-x) hover:after:translate-y-(--bottom-y)',
        },
        manual: {
            top: 'data-[state=active]:before:-translate-x-(--top-x) data-[state=active]:before:-translate-y-(--top-y)',
            bottom: 'data-[state=active]:after:translate-x-(--bottom-x) data-[state=active]:after:translate-y-(--bottom-y)',
        },
    };

    const toLength = (value: number | string): string =>
        typeof value === 'number' ? `${value}px` : value;
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="slice-text"
    data-text={text}
    aria-label={text}
    data-state={trigger === 'manual'
        ? active
            ? 'active'
            : 'inactive'
        : undefined}
    style:--top-x={toLength(topX)}
    style:--top-y={toLength(topY)}
    style:--bottom-x={toLength(bottomX)}
    style:--bottom-y={toLength(bottomY)}
    style:--easing={easing}
    class={cn(
        'group inline-grid leading-none',
        'before:col-start-1 before:row-start-1 before:pointer-events-none before:transform-gpu before:translate-x-0 before:translate-y-0 before:transition-transform before:ease-(--easing) before:duration-150 before:content-[attr(data-text)] motion-reduce:before:transition-none',
        'after:col-start-1 after:row-start-1 after:pointer-events-none after:translate-x-0 after:translate-y-0 after:transition-transform after:transform-gpu after:ease-(--easing) after:duration-150 after:content-[attr(data-text)] motion-reduce:after:transition-none',
        cut === 'diagonal'
            ? 'before:[clip-path:polygon(0_0,100%_0,100%_calc(10%+0.5px),0_calc(90%+0.5px))]'
            : 'before:[clip-path:polygon(0_0,100%_0,100%_calc(50%+0.5px),0_calc(50%+0.5px))]',
        cut === 'diagonal'
            ? 'after:[clip-path:polygon(0_calc(90%+0.5px),100%_calc(10%+0.5px),100%_100%,0_100%)]'
            : 'after:[clip-path:polygon(0%_calc(50%+0.5px),100%_calc(50%+0.5px),100%_100%,0%_100%)]',
        SLICE[trigger].top,
        SLICE[trigger].bottom,
        className,
    )}
    {...restProps}
>
    {@render children?.()}
</svelte:element>
