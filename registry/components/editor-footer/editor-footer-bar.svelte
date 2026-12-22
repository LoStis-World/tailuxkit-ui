<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type EditorFooterBarProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>,
        HTMLDivElement
    > & {
        actions?: Snippet;
        listLabel?: string;
    };
</script>

<script lang="ts">
    import * as Tabs from '@/components/ui/tabs';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        actions,
        listLabel,
        class: className,
        children,
        ...restProps
    }: EditorFooterBarProps = $props();

    let atStart = $state(true);
    let atEnd = $state(true);
    let list = $state<HTMLElement | null>(null);

    function measure(node: HTMLElement) {
        const update = () => {
            atStart = node.scrollLeft <= 1;
            atEnd = node.scrollLeft + node.clientWidth >= node.scrollWidth - 1;
        };
        const observer = new ResizeObserver(update);

        observer.observe(node);
        node.addEventListener('scroll', update, { passive: true });
        update();

        return () => {
            observer.disconnect();
            node.removeEventListener('scroll', update);
        };
    }

    function scrollBy(direction: number) {
        list?.scrollBy({
            left: direction * list.clientWidth * 0.6,
            behavior: 'smooth',
        });
    }
</script>

<div
    bind:this={ref}
    data-tlxk="editor-footer-bar"
    class={cn('flex h-8 items-stretch', className)}
    {...restProps}
>
    <button
        type="button"
        tabindex="-1"
        aria-hidden="true"
        data-tlxk="editor-footer-arrow"
        hidden={atStart}
        class="grid w-7 shrink-0 place-items-center border-border text-muted-foreground border-r hover:bg-muted hover:text-foreground"
        onclick={() => scrollBy(-1)}
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4 rtl:-scale-x-100"
        >
            <path d="m15 6-6 6 6 6" />
        </svg>
    </button>
    <Tabs.List
        bind:ref={list}
        aria-label={listLabel}
        data-tlxk="editor-footer-list"
        class="h-full! w-auto min-w-0 flex-1 justify-start gap-0 overflow-x-auto rounded-none bg-transparent p-0 [scrollbar-width:none]"
        {@attach measure}
    >
        {@render children?.()}
    </Tabs.List>
    <button
        type="button"
        tabindex="-1"
        aria-hidden="true"
        data-tlxk="editor-footer-arrow"
        hidden={atEnd}
        class="grid w-7 shrink-0 place-items-center border-border text-muted-foreground border-l hover:bg-muted hover:text-foreground"
        onclick={() => scrollBy(1)}
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-4 rtl:-scale-x-100"
        >
            <path d="m9 6 6 6-6 6" />
        </svg>
    </button>
    {@render actions?.()}
</div>
