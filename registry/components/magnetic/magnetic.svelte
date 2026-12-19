<script lang="ts">
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';
    import { magnetic } from './magnetic.svelte.js';

    let {
        ref = $bindable(null),
        as = 'span',
        radius = 130,
        strength = 0.5,
        class: className,
        children,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLElement>> & {
        as?: 'span' | 'div';
        radius?: number;
        strength?: number;
        children: Snippet;
    } = $props();
</script>

<svelte:element
    this={as}
    bind:this={ref}
    data-tlxk="magnetic"
    {@attach magnetic({ radius, strength })}
    {...restProps}
    class={cn('inline-block', className)}
>
    {@render children()}
</svelte:element>
