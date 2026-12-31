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
        eyebrow = 'The Sunday phrase',
        title = 'One new phrase in your inbox every Sunday',
        description = 'What it means word for word, when people really say it, and how to answer.',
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
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    {#if eyebrow}
        <p class="mb-5 text-sm font-medium text-muted-foreground">{eyebrow}</p>
    {/if}
    <Heading display as="h2" class="mb-0 max-w-5xl text-balance">
        {title}
    </Heading>

    <form {action} {method} {onsubmit} class="mt-14 sm:mt-24">
        <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:gap-8">
            <Label for="newsletter-{uid}" class="sr-only">{label}</Label>
            <div
                data-tlxk="cta-newsletter-line"
                class="relative min-w-0 border-b-2 border-foreground/50 pb-3 sm:flex-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary has-[input:focus]:after:scale-x-100 has-[[aria-invalid=true]]:border-destructive motion-safe:after:transition-[scale] motion-safe:after:duration-900 motion-safe:after:ease-[cubic-bezier(0.22,1,0.36,1)] rtl:after:origin-right"
            >
                <Input
                    id="newsletter-{uid}"
                    type="email"
                    {name}
                    {placeholder}
                    autocomplete="email"
                    required
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={error ? `${uid}-error` : undefined}
                    class="h-auto rounded-none border-0 bg-transparent p-0 text-[clamp(1.5rem,1rem+2.6vw,3.25rem)]/[1.3] tracking-tight shadow-none focus-visible:ring-0 aria-invalid:ring-0 md:text-[clamp(1.5rem,1rem+2.6vw,3.25rem)]/[1.3] dark:bg-transparent"
                />
            </div>
            <Button size="lg" type="submit" disabled={processing}>
                {submitLabel}
            </Button>
        </div>
        <Field.Error
            id="{uid}-error"
            errors={error ? [{ message: error }] : undefined}
            class="mt-3"
        />
    </form>

    <div
        class="mt-6 grid gap-x-10 gap-y-3 text-muted-foreground sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
    >
        {#if description}
            <p class="max-w-md text-pretty">{description}</p>
        {/if}
        {#if note}
            <p class="text-sm text-pretty sm:col-start-2 sm:pt-1 sm:text-end">
                {note}
            </p>
        {/if}
    </div>
</section>
