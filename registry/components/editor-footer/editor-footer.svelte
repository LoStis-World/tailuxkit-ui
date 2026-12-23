<script lang="ts" module>
    import type { Tabs as TabsPrimitive } from 'bits-ui';

    export type EditorFooterProps = Omit<TabsPrimitive.RootProps, 'value'> & {
        value?: string;
    };
</script>

<script lang="ts">
    import * as Tabs from '@/components/ui/tabs';
    import { cn } from '@/lib/utils.js';
    import { setEditorFooterContext } from './context.js';

    let {
        ref = $bindable(null),
        value = $bindable(''),
        class: className,
        children,
        ...restProps
    }: EditorFooterProps = $props();

    setEditorFooterContext({
        get value() {
            return value;
        },
        toggle: (next) => {
            value = value === next ? '' : next;
        },
    });
</script>

<Tabs.Root
    bind:ref
    bind:value
    activationMode="manual"
    data-tlxk="editor-footer"
    class={cn(
        'gap-0 overflow-clip border-t border-border bg-muted/30',
        className,
    )}
    {...restProps}
>
    {@render children?.()}
</Tabs.Root>
