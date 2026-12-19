<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type NewsletterInlineProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        error?: string;
        processing?: boolean;
        name?: string;
        label?: string;
        placeholder?: string;
        submitLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import * as Field from '@/components/ui/field';

    let {
        ref = $bindable(null),
        title = 'Liked this recipe?',
        description = 'Get three like it every Friday, with a shopping list.',
        action = '#',
        method = 'post',
        onsubmit,
        error,
        processing = false,
        name = 'email',
        label = 'Email address',
        placeholder = 'you@example.com',
        submitLabel = 'Subscribe',
        class: className,
        ...restProps
    }: NewsletterInlineProps = $props();

    const uid = $props.id();
</script>

<aside
    bind:this={ref}
    data-tlxk="newsletter-inline"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn(
        'mx-auto my-10 max-w-2xl rounded-[calc(var(--radius)*2)] border-s-4 border-primary bg-muted px-5 py-5 sm:px-6',
        className,
    )}
>
    <p id="{uid}-title" class="font-semibold">{title}</p>
    {#if description}
        <p class="mt-1 text-sm text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
    <form
        {action}
        {method}
        {onsubmit}
        class="mt-4 flex flex-col gap-2 sm:flex-row"
    >
        <Label for="{uid}-email" class="sr-only">{label}</Label>
        <Input
            id="{uid}-email"
            type="email"
            {name}
            {placeholder}
            autocomplete="email"
            required
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={error ? `${uid}-error` : undefined}
            class="h-9 bg-background sm:flex-1 dark:bg-background"
        />
        <Button type="submit" disabled={processing}>{submitLabel}</Button>
    </form>
    <Field.Error
        id="{uid}-error"
        errors={error ? [{ message: error }] : undefined}
        class="mt-2"
    />
</aside>
