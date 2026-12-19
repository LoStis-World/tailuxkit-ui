<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { SidenotesProps } from './index.js';

    let {
        ref = $bindable(null),
        class: className,
        children,
        ...restProps
    }: SidenotesProps = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="sidenotes"
    {...restProps}
    class={cn(
        '@container/sidenotes [--sidenote-gap:2rem] [--sidenote-width:min(14rem,32cqi)]',
        className,
    )}
>
    <div
        class="[counter-reset:sidenote] @xl/sidenotes:pe-[calc(var(--sidenote-width)+var(--sidenote-gap))]"
    >
        {@render children?.()}
    </div>
</div>
