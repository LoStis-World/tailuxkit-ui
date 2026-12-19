<script lang="ts" module>
    import type { Snippet } from 'svelte';

    export type DropdownMenuProps = {
        open?: boolean;
        onOpenChange?: (open: boolean) => void;
        children: Snippet;
    };
</script>

<script lang="ts">
    import * as Popover from '../popover/index.js';
    import { setMenuContext } from './context.js';

    let {
        open = $bindable(false),
        onOpenChange,
        children,
    }: DropdownMenuProps = $props();

    let openFrom: 'first' | 'last' = $state('first');

    setMenuContext({
        setOpen: (next) => (open = next),
        close: () => (open = false),
        openFrom: () => openFrom,
        setOpenFrom: (from) => (openFrom = from),
    });
</script>

<Popover.Root bind:open {onOpenChange}>
    {@render children()}
</Popover.Root>
