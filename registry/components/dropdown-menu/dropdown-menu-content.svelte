<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { PopoverAlign, PopoverSide } from '../popover/index.js';

    export type DropdownMenuContentProps = {
        side?: PopoverSide;
        align?: PopoverAlign;
        sideOffset?: number;
        class?: string;
        children: Snippet;
    };

    function menuitems(root: HTMLElement): HTMLElement[] {
        return [
            ...root.querySelectorAll<HTMLElement>(
                '[role="menuitem"]:not([aria-disabled="true"])',
            ),
        ];
    }
</script>

<script lang="ts">
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import * as Popover from '../popover/index.js';
    import { getMenuContext } from './context.js';

    let {
        side = 'bottom',
        align = 'start',
        sideOffset = 6,
        class: className,
        children,
    }: DropdownMenuContentProps = $props();

    const ctx = getMenuContext();

    let el = $state<HTMLElement | null>(null);

    function focusAt(index: number) {
        if (!el) {
            return;
        }

        const items = menuitems(el);

        if (items.length === 0) {
            return;
        }

        const next = (index + items.length) % items.length;
        items.forEach((item, i) => (item.tabIndex = i === next ? 0 : -1));
        items[next].focus();
    }

    function currentIndex(): number {
        if (!el) {
            return -1;
        }

        return menuitems(el).indexOf(document.activeElement as HTMLElement);
    }

    function onkeydown(event: KeyboardEvent) {
        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                focusAt(currentIndex() + 1);
                break;
            case 'ArrowUp':
                event.preventDefault();
                focusAt(currentIndex() - 1);
                break;
            case 'Home':
                event.preventDefault();
                focusAt(0);
                break;
            case 'End':
                event.preventDefault();
                focusAt(-1);
                break;
            case 'Tab':
                ctx.close();
                break;
            default:
                if (event.key.length === 1 && /\S/.test(event.key)) {
                    typeahead(event.key.toLowerCase());
                }
        }
    }

    function typeahead(char: string) {
        if (!el) {
            return;
        }

        const items = menuitems(el);
        const from = currentIndex() + 1;
        const ordered = [...items.slice(from), ...items.slice(0, from)];
        const match = ordered.find((item) =>
            item.textContent?.trim().toLowerCase().startsWith(char),
        );

        if (match) {
            items.forEach((item) => (item.tabIndex = item === match ? 0 : -1));
            match.focus();
        }
    }

    function focusOnOpen(node: HTMLElement) {
        return on(node, 'toggle', (event) => {
            if ((event as ToggleEvent).newState !== 'open') {
                return;
            }

            const last = ctx.openFrom() === 'last';
            ctx.setOpenFrom('first');
            requestAnimationFrame(() => focusAt(last ? -1 : 0));
        });
    }
</script>

<Popover.Content
    bind:ref={el}
    {@attach focusOnOpen}
    {side}
    {align}
    {sideOffset}
    role="menu"
    {onkeydown}
    class={cn('w-auto min-w-48 max-w-xs p-1', className)}
>
    {@render children()}
</Popover.Content>
