<script lang="ts" module>
    import type {
        HTMLInputAttributes,
        HTMLInputTypeAttribute,
    } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FloatingLabelProps = WithElementRef<
        Omit<
            HTMLInputAttributes,
            'placeholder' | 'children' | 'files' | 'type'
        > & { type?: Exclude<HTMLInputTypeAttribute, 'file'> },
        HTMLInputElement
    > & {
        label: string;
        hint?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Input } from '@/components/ui/input';

    let {
        ref = $bindable(null),
        value = $bindable(),
        label,
        hint,
        id,
        class: className,
        ...restProps
    }: FloatingLabelProps = $props();

    const uid = $props.id();
    const inputId = $derived(id ?? `${uid}-input`);
</script>

<div data-tlxk="floating-label" class={cn('relative', className)}>
    <Input
        bind:ref
        bind:value
        id={inputId}
        placeholder=" "
        aria-describedby={hint ? `${uid}-hint` : undefined}
        {...restProps}
        class="peer h-14 rounded-xl px-4 pt-5 pb-1.5 user-invalid:border-destructive user-invalid:ring-[3px] user-invalid:ring-destructive/20"
    />
    <label
        for={inputId}
        class="pointer-events-none absolute start-4 top-4 text-sm leading-6 text-muted-foreground transition-[top,font-size,line-height] duration-[calc(200ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] peer-focus:top-2 peer-focus:text-xs peer-focus:leading-4 peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:leading-4 peer-user-invalid:text-destructive motion-reduce:transition-none"
    >
        {label}
    </label>
    {#if hint}
        <p
            id="{uid}-hint"
            data-tlxk="floating-label-hint"
            class="mt-1.5 ps-4 text-sm text-muted-foreground peer-user-invalid:text-destructive"
        >
            {hint}
        </p>
    {/if}
</div>
