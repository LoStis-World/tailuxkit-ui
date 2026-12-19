<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type SwipeRowProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        actions: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        actions,
        class: className,
        children,
        ...restProps
    }: SwipeRowProps = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="swipe-row"
    {...restProps}
    class={cn(
        'group/swipe relative isolate flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain bg-background [scrollbar-width:none] pointer-fine:overflow-x-clip [&::-webkit-scrollbar]:hidden',
        className,
    )}
>
    <div data-tlxk="swipe-row-content" class="w-full shrink-0 snap-start">
        {@render children?.()}
    </div>
    <div
        data-tlxk="swipe-row-actions"
        class="flex shrink-0 snap-end items-stretch pointer-fine:absolute pointer-fine:inset-y-0 pointer-fine:right-0 pointer-fine:translate-x-2 pointer-fine:items-center pointer-fine:gap-1 pointer-fine:bg-linear-to-l pointer-fine:from-background pointer-fine:from-70% pointer-fine:pr-3 pointer-fine:pl-10 pointer-fine:opacity-0 pointer-fine:transition-[opacity,translate] pointer-fine:duration-200 pointer-fine:ease-[cubic-bezier(0.23,1,0.32,1)] pointer-fine:group-focus-within/swipe:translate-x-0 pointer-fine:group-focus-within/swipe:opacity-100 pointer-fine:group-hover/swipe:translate-x-0 pointer-fine:group-hover/swipe:opacity-100 motion-reduce:pointer-fine:translate-x-0"
    >
        {@render actions()}
    </div>
</div>
