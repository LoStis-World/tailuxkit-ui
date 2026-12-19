<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { DockProps } from './index.js';

    let {
        ref = $bindable(null),
        size = '3rem',
        magnification = 1.6,
        class: className,
        children,
        ...restProps
    }: DockProps = $props();
</script>

<ul
    bind:this={ref}
    role="list"
    data-tlxk="dock"
    style:--dock-size={size}
    style:--dock-mag={magnification}
    {...restProps}
    class={cn(
        'mx-auto flex h-[calc(var(--dock-size)+1rem)] w-max items-end gap-2 rounded-2xl border bg-background/80 p-2 shadow-lg backdrop-blur-md',
        className,
    )}
>
    {@render children?.()}
</ul>
