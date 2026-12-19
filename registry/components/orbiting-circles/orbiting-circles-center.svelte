<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type OrbitingCirclesCenterProps = WithElementRef<
        Omit<HTMLAttributes<HTMLDivElement>, 'children'>,
        HTMLDivElement
    > & {
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: OrbitingCirclesCenterProps = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="orbiting-circles-center"
    {...restProps}
    class={cn('z-10 grid place-items-center', className)}
>
    {@render children()}
</div>
