<script lang="ts">
    import type { HTMLAttributes } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { WithElementRef } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        for: target = 'page',
        track = true,
        class: className,
        ...restProps
    }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
        for?: 'page' | 'parent';
        track?: boolean;
    } = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="scroll-progress"
    aria-hidden="true"
    {...restProps}
    class={cn(
        'left-0 z-50 h-1 w-full',
        'not-supports-[animation-timeline:scroll()]:hidden',
        target === 'parent' ? 'sticky top-0' : 'fixed top-0',
        'before:absolute before:inset-0 before:origin-left before:bg-primary',
        'before:will-change-transform',
        target === 'parent'
            ? 'before:scroll-progress-parent'
            : 'before:scroll-progress-page',
        track && 'bg-primary/15',
        className,
    )}
></div>
