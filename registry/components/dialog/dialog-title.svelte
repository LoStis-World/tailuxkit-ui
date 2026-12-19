<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn, type WithElementRef } from '@/lib/utils.js';
    import { getDialogContext } from './context.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLHeadingElement>> & {
        children: Snippet;
    } = $props();

    const ctx = getDialogContext();

    function announce() {
        ctx.setHasTitle(true);

        return () => ctx.setHasTitle(false);
    }
</script>

<h2
    bind:this={ref}
    {@attach announce}
    id={ctx.titleId}
    data-tlxk="dialog-title"
    {...restProps}
    class={cn('text-lg leading-none font-semibold', className)}
>
    {@render children()}
</h2>
