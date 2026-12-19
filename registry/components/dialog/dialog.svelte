<script lang="ts" module>
    import type { Snippet } from 'svelte';

    export type DialogProps = {
        open?: boolean;
        onOpenChange?: (open: boolean) => void;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { setDialogContext } from './context.js';

    let {
        open = $bindable(false),
        onOpenChange,
        children,
    }: DialogProps = $props();

    const uid = $props.id();

    let el: HTMLDialogElement | null = null;
    let hasTitle = $state(false);
    let hasDescription = $state(false);

    function setOpen(next: boolean): void {
        if (next === open) {
            return;
        }

        open = next;
        onOpenChange?.(next);
    }

    $effect(() => {
        if (!el) {
            return;
        }

        if (open && !el.open) {
            el.showModal();
        } else if (!open && el.open) {
            el.close();
        }
    });

    setDialogContext({
        dialogId: `dialog-${uid}`,
        titleId: `dialog-title-${uid}`,
        descriptionId: `dialog-description-${uid}`,
        open: () => open,
        setOpen,
        register: (node) => (el = node),
        hasTitle: () => hasTitle,
        setHasTitle: (value) => (hasTitle = value),
        hasDescription: () => hasDescription,
        setHasDescription: (value) => (hasDescription = value),
    });
</script>

{@render children()}
