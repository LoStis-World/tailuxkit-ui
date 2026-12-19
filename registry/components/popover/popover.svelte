<script lang="ts" module>
    import type { Snippet } from 'svelte';

    export type PopoverProps = {
        open?: boolean;
        onOpenChange?: (open: boolean) => void;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { setPopoverContext } from './context.js';

    let {
        open = $bindable(false),
        onOpenChange,
        children,
    }: PopoverProps = $props();

    const uid = $props.id();

    let contentEl: HTMLElement | null = null;

    const hasPopover =
        typeof HTMLElement !== 'undefined' &&
        'popover' in HTMLElement.prototype;

    function setOpen(next: boolean): void {
        if (next === open) {
            return;
        }

        open = next;
        onOpenChange?.(next);
    }

    $effect(() => {
        if (!contentEl || !hasPopover) {
            return;
        }

        const shown = contentEl.matches(':popover-open');

        if (open && !shown) {
            contentEl.showPopover();
        } else if (!open && shown) {
            contentEl.hidePopover();
        }
    });

    setPopoverContext({
        id: `popover-${uid}`,
        anchor: `--tlx-popover-${uid}`,
        open: () => open,
        setOpen,
        register: (el) => (contentEl = el),
    });
</script>

{@render children()}
