<script lang="ts" module>
    import type {
        HTMLInputAttributes,
        HTMLInputTypeAttribute,
    } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type InlineInputProps = WithElementRef<
        Omit<HTMLInputAttributes, 'children' | 'files' | 'type'> & {
            type?: Exclude<HTMLInputTypeAttribute, 'file'>;
        },
        HTMLInputElement
    >;
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Input } from '@/components/ui/input';

    let {
        ref = $bindable(null),
        value = $bindable(),
        class: className,
        ...restProps
    }: InlineInputProps = $props();
</script>

<Input
    bind:ref
    bind:value
    data-tlxk="inline-input"
    {...restProps}
    class={cn(
        'inline-block h-auto w-auto min-w-[6ch] rounded-none border-0 border-b-2 bg-transparent dark:bg-transparent px-1 py-0 align-baseline text-[length:inherit] leading-[inherit] text-foreground field-sizing-content placeholder:text-muted-foreground/60 focus-visible:border-primary focus-visible:ring-0 aria-invalid:border-destructive aria-invalid:ring-0 user-invalid:border-destructive md:text-[length:inherit] dark:bg-transparent',
        className,
    )}
/>
