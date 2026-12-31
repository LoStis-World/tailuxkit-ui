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
        'relative mx-auto my-16 max-w-2xl rounded-[calc(var(--radius)*2)] bg-muted px-5 pt-20 pb-8 text-center perspective-[60rem] before:absolute before:inset-x-0 before:top-0 before:h-12 before:origin-top before:rounded-t-[calc(var(--radius)*2)] before:bg-[color-mix(in_oklab,var(--foreground)_14%,var(--background))] dark:before:bg-[color-mix(in_oklab,var(--foreground)_26%,var(--background))] before:[clip-path:polygon(0_0,100%_0,50%_100%)] focus-within:before:rotate-x-180 motion-safe:before:transition-[rotate,transform] motion-safe:before:duration-[calc(700ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] sm:px-10 sm:pb-10',
        className,
    )}
>
    <p
        id="{uid}-title"
        class="font-heading text-2xl font-semibold text-balance"
    >
        {title}
    </p>
    {#if description}
        <p class="mt-2 text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}
    <form
        {action}
        {method}
        {onsubmit}
        class="mx-auto mt-6 flex max-w-lg flex-col gap-3 sm:flex-row"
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
            class="bg-background sm:flex-1 dark:bg-background"
        />
        <Button type="submit" disabled={processing} class="">
            {submitLabel}
        </Button>
    </form>
    <Field.Error
        id="{uid}-error"
        errors={error ? [{ message: error }] : undefined}
        class="mt-3 text-center"
    />
</aside>
