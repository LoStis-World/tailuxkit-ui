<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import { tv } from 'tailwind-variants';
    import type { WithElementRef } from '@/lib/utils.js';

    export const menuItem = tv({
        base: 'flex cursor-default items-center gap-2.5 rounded-xl px-3 py-2 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[variant=danger]:text-destructive data-[variant=danger]:focus:bg-destructive/10 [&_svg]:size-4 [&_svg]:shrink-0',
    });

    export type DropdownMenuItemProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        disabled?: boolean;
        closeOnSelect?: boolean;
        variant?: 'default' | 'danger';
        onSelect?: (event: Event) => void;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { getMenuContext } from './context.js';

    let {
        ref = $bindable(null),
        disabled = false,
        closeOnSelect = true,
        variant = 'default',
        onSelect,
        class: className,
        children,
        ...restProps
    }: DropdownMenuItemProps = $props();

    const ctx = getMenuContext();

    function run(event: Event) {
        if (disabled) {
            return;
        }

        onSelect?.(event);

        if (closeOnSelect) {
            ctx.close();
        }
    }
</script>

<div
    bind:this={ref}
    role="menuitem"
    tabindex="-1"
    data-tlxk="dropdown-menu-item"
    data-variant={variant}
    aria-disabled={disabled || undefined}
    onclick={run}
    onkeydown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            run(event);
        }
    }}
    {...restProps}
    class={cn(menuItem(), className)}
>
    {@render children()}
</div>
