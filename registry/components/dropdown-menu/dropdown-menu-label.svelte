<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn, type WithElementRef } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        children: Snippet;
    } = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="dropdown-menu-label"
    {...restProps}
    class={cn(
        'px-3 py-1.5 text-xs font-medium text-muted-foreground',
        className,
    )}
>
    {@render children()}
</div>
