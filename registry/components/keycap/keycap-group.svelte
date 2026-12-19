<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn, type WithElementRef } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLElement>> = $props();
</script>

<kbd
    bind:this={ref}
    data-tlxk="keycap-group"
    {...restProps}
    class={cn(
        'not-rich-text inline-flex items-baseline gap-[0.25em] font-sans',
        className,
    )}
>
    {@render children?.()}
</kbd>
