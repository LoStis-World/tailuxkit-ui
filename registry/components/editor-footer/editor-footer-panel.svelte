<script lang="ts">
    import type { Tabs as TabsPrimitive } from 'bits-ui';
    import * as Tabs from '@/components/ui/tabs';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        class: className,
        ...restProps
    }: TabsPrimitive.ContentProps = $props();
</script>

<Tabs.Content
    bind:ref
    data-tlxk="editor-footer-panel"
    class={cn('border-t border-border p-4', className)}
    {...restProps}
/>
