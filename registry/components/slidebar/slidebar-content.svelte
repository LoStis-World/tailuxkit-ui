<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn, type WithElementRef } from '@/lib/utils.js';
    import { getSlidebarContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        children: Snippet;
    } = $props();

    const ctx = getSlidebarContext();
</script>

<div
    bind:this={ref}
    data-tlxk="slidebar-content"
    inert={!ctx.open()}
    {...restProps}
    class={cn('min-h-0 flex-1 overflow-y-auto p-5', className)}
>
    {@render children()}
</div>
