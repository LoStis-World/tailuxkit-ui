<script lang="ts">
    import type {
        HTMLAnchorAttributes,
        HTMLButtonAttributes,
    } from 'svelte/elements';
    import { cn } from '@/lib/utils.js';
    import type { DockItemProps } from './index.js';

    let {
        ref = $bindable(null),
        label,
        href,
        class: className,
        children,
        ...restProps
    }: DockItemProps = $props();

    const control =
        'flex size-full items-center justify-center rounded-xl bg-muted text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-1/2';
</script>

<li
    class="group/dock-item relative flex size-[calc(var(--dock-size)*var(--dock-scale))] shrink-0 transition-[width,height] duration-200 ease-out [--dock-scale:1] hover:[--dock-scale:var(--dock-mag)] has-focus-visible:[--dock-scale:var(--dock-mag)] motion-reduce:transition-none [@media(hover:hover)]:[&:has(+*+*:hover)]:[--dock-scale:calc(1+(var(--dock-mag)-1)*0.2)] [@media(hover:hover)]:[&:has(+*:hover)]:[--dock-scale:calc(1+(var(--dock-mag)-1)*0.5)] [@media(hover:hover)]:[*:hover+*+&]:[--dock-scale:calc(1+(var(--dock-mag)-1)*0.2)] [@media(hover:hover)]:[*:hover+&]:[--dock-scale:calc(1+(var(--dock-mag)-1)*0.5)] [&:has(+*+*_:focus-visible)]:[--dock-scale:calc(1+(var(--dock-mag)-1)*0.2)] [&:has(+*_:focus-visible)]:[--dock-scale:calc(1+(var(--dock-mag)-1)*0.5)] [*:has(:focus-visible)+*+&]:[--dock-scale:calc(1+(var(--dock-mag)-1)*0.2)] [*:has(:focus-visible)+&]:[--dock-scale:calc(1+(var(--dock-mag)-1)*0.5)]"
>
    <span
        aria-hidden="true"
        class="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 rounded-md border bg-popover px-2 py-1 text-xs whitespace-nowrap text-popover-foreground opacity-0 shadow-sm transition-[opacity,translate] duration-150 group-hover/dock-item:translate-y-0 group-hover/dock-item:opacity-100 group-has-focus-visible/dock-item:translate-y-0 group-has-focus-visible/dock-item:opacity-100 motion-reduce:transition-none"
    >
        {label}
    </span>
    {#if href}
        <a
            bind:this={ref}
            data-tlxk="dock-item"
            {href}
            aria-label={label}
            {...restProps as HTMLAnchorAttributes}
            class={cn(control, className)}
        >
            {@render children()}
        </a>
    {:else}
        <button
            bind:this={ref}
            type="button"
            data-tlxk="dock-item"
            aria-label={label}
            {...restProps as HTMLButtonAttributes}
            class={cn(control, className)}
        >
            {@render children()}
        </button>
    {/if}
</li>
