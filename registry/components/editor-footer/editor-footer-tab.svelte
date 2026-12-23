<script lang="ts" module>
    import type { Tabs as TabsPrimitive } from 'bits-ui';

    export type EditorFooterTabProps = TabsPrimitive.TriggerProps & {
        count?: number;
    };
</script>

<script lang="ts">
    import * as Tabs from '@/components/ui/tabs';
    import { cn } from '@/lib/utils.js';
    import { getEditorFooterContext } from './context.js';

    let {
        ref = $bindable(null),
        value,
        count,
        class: className,
        children,
        onclick,
        onpointerdowncapture,
        onkeydown,
        ...restProps
    }: EditorFooterTabProps = $props();

    const footer = getEditorFooterContext();

    let wasOpen = false;
</script>

<Tabs.Trigger
    bind:ref
    {value}
    data-tlxk="editor-footer-tab"
    class={cn(
        'h-full flex-none gap-1.5 rounded-none border-0 border-r border-border px-3 text-xs first:ps-5 hover:bg-muted/50 focus-visible:ring-inset data-active:bg-muted dark:data-active:border-border dark:data-active:bg-muted',
        "[&_svg:not([class*='size-'])]:size-3.5",
        className,
    )}
    onpointerdowncapture={(event) => {
        onpointerdowncapture?.(event);
        wasOpen = footer.value === value;
    }}
    onkeydown={(event) => {
        onkeydown?.(event);

        if (
            (event.key === 'Enter' || event.key === ' ') &&
            footer.value === value
        ) {
            event.preventDefault();
            footer.toggle(value);
        }
    }}
    onclick={(event) => {
        onclick?.(event);

        const open = event.detail === 0 ? footer.value === value : wasOpen;

        wasOpen = false;

        if (open) {
            event.preventDefault();
            footer.toggle(value);
        }
    }}
    {...restProps}
>
    {@render children?.()}
    {#if count}
        <span
            class="min-w-4 rounded-full bg-foreground/10 px-1 text-[0.625rem] leading-4 text-muted-foreground tabular-nums"
        >
            {count}
        </span>
    {/if}
</Tabs.Trigger>
