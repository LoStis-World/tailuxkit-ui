<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaNewsletterProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        eyebrow?: string;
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
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import * as Field from '@/components/ui/field';
    import { Heading } from '@/components/heading';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        eyebrow = 'Newsletter',
        title = 'One email a month, no more',
        description = 'What we shipped, what we learned and one tip for getting paid faster.',
        action = '#',
        method = 'post',
        onsubmit,
        error,
        processing = false,
        name = 'email',
        label = 'Email address',
        placeholder = 'you@example.com',
        submitLabel = 'Subscribe',
        note = 'Unsubscribe with one click. We never share your address.',
        class: className,
        ...restProps
    }: CtaNewsletterProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-newsletter"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mx-auto flex max-w-xl flex-col items-center text-center">
        {#if eyebrow}
            <p class="mb-3 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading
            as="h2"
            class="mb-0 text-[clamp(1.625rem,1.4rem+1vw,2.25rem)]/[1.15]"
        >
            {title}
        </Heading>
        {#if description}
            <p class="mt-3 text-pretty text-muted-foreground">{description}</p>
        {/if}

        <form
            {action}
            {method}
            {onsubmit}
            class="mt-8 flex w-full flex-col gap-3 sm:flex-row"
        >
            <Label for="newsletter-{uid}" class="sr-only">{label}</Label>
            <Input
                id="newsletter-{uid}"
                type="email"
                {name}
                {placeholder}
                autocomplete="email"
                required
                aria-invalid={error ? 'true' : undefined}
                aria-describedby={error ? `${uid}-error` : undefined}
                class="h-10 sm:flex-1"
            />
            <Button type="submit" size="lg" disabled={processing} class="h-10">
                {submitLabel}
            </Button>
        </form>
        <Field.Error
            id="{uid}-error"
            errors={error ? [{ message: error }] : undefined}
            class="mt-3"
        />

        {#if note}
            <p class="mt-3 text-xs text-muted-foreground">{note}</p>
        {/if}
    </div>
</section>
