<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn, type WithElementRef } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        class: className,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
    bind:this={ref}
    role="separator"
    data-tlxk="dropdown-menu-separator"
    {...restProps}
    class={cn('-mx-1 my-1 h-px bg-border/60', className)}
></div>
