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
    }: WithElementRef<HTMLAttributes<HTMLParagraphElement>> & {
        children: Snippet;
    } = $props();

    const ctx = getDialogContext();

    function announce() {
        ctx.setHasDescription(true);

        return () => ctx.setHasDescription(false);
    }
</script>

<p
    bind:this={ref}
    {@attach announce}
    id={ctx.descriptionId}
    data-tlxk="dialog-description"
    {...restProps}
    class={cn('mt-1.5 text-sm text-pretty text-muted-foreground', className)}
>
    {@render children()}
</p>
