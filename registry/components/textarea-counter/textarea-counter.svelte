<script lang="ts" module>
    import type { HTMLTextareaAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TextareaCounterProps = WithElementRef<
        Omit<HTMLTextareaAttributes, 'children' | 'maxlength'>,
        HTMLTextAreaElement
    > & {
        maxlength: number;
        countLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Textarea } from '@/components/ui/textarea';

    let {
        ref = $bindable(null),
        value = $bindable(''),
        maxlength,
        countLabel = 'characters',
        class: className,
        ...restProps
    }: TextareaCounterProps = $props();

    const uid = $props.id();
    const count = $derived(String(value ?? '').length);
</script>

<div
    data-tlxk="textarea-counter"
    class={cn('flex flex-col gap-1.5', className)}
>
    <Textarea
        bind:ref
        bind:value
        {maxlength}
        aria-describedby="{uid}-count"
        {...restProps}
    />
    <p
        id="{uid}-count"
        data-tlxk="textarea-counter-count"
        data-full={count >= maxlength}
        class="self-end text-xs text-muted-foreground tabular-nums data-[full=true]:font-medium data-[full=true]:text-destructive"
    >
        {count} / {maxlength}<span class="sr-only">{` ${countLabel}`}</span>
    </p>
</div>
