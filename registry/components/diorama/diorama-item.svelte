<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DioramaItemProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        as?: 'div' | 'figure' | 'li' | 'a';
        depth?: number;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        as = 'div',
        depth = 0,
        class: className,
        children,
        ...restProps
    }: DioramaItemProps = $props();
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="diorama-item"
    {...restProps}
    style:--dio-z={depth}
    class={cn(
        'transform-[translateZ(calc(var(--dio-z,0)*1px))] transform-3d motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] group-data-dof/diorama:blur-[calc(max(var(--dio-z,0),var(--dio-z,0)*-1)*0.011px)]',
        className,
    )}
>
    {@render children()}
</svelte:element>
