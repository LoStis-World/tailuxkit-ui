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
    }: WithElementRef<HTMLAttributes<HTMLElement>> & {
        children: Snippet;
    } = $props();

    const ctx = getSlidebarContext();
</script>

<header
    bind:this={ref}
    data-tlxk="slidebar-header"
    inert={!ctx.open()}
    {...restProps}
    class={cn('shrink-0 border-b border-primary-foreground/15 p-5', className)}
>
    {@render children()}
</header>
