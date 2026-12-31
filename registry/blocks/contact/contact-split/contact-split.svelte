<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactDetails = {
        email?: string;
        phone?: string;
        address?: string;
    };

    export type ContactSplitProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        details?: ContactDetails;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<Record<'name' | 'email' | 'message', string>>;
        processing?: boolean;
        nameLabel?: string;
        emailLabel?: string;
        messageLabel?: string;
        submitLabel?: string;
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import * as Field from '@/components/ui/field';
    import { Textarea } from '@/components/ui/textarea';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Contact',
        title = 'Tell us about your project',
        description = 'Write a few lines about what you need. We answer within one working day, usually sooner.',
        details = {
            email: 'hello@example.com',
            phone: '+1 555 0100',
            address: '12 Harbor Street, 3011 Rotterdam',
        },
        action = '#',
        method = 'post',
        onsubmit,
        errors = {},
        processing = false,
        nameLabel = 'Name',
        emailLabel = 'Email',
        messageLabel = 'Message',
        submitLabel = 'Send message',
        note = 'We only use your details to answer this message.',
        class: className,
        ...restProps
    }: ContactSplitProps = $props();

    const uid = $props.id();
</script>

{#snippet fieldError(name: 'name' | 'email' | 'message')}
    <Field.Error
        id="{uid}-{name}-error"
        errors={errors[name] ? [{ message: errors[name] }] : undefined}
    />
{/snippet}

{#snippet icon(path: string)}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.6"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-5 shrink-0 text-muted-foreground"
    >
        <path d={path} />
    </svg>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="contact-split"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16',
        className,
    )}
>
    <div class="flex flex-col justify-between gap-10">
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            {#if description}
                <p class="mt-4 text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </div>

        {#if details && (details.email || details.phone || details.address)}
            <address class="divide-y border-y not-italic">
                {#if details.email}
                    <a
                        href="mailto:{details.email}"
                        class="flex items-center gap-4 py-4 transition-colors duration-300 outline-none hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {@render icon('M4 6h16v12H4zM4 7l8 6 8-6')}
                        {details.email}
                    </a>
                {/if}
                {#if details.phone}
                    <a
                        href="tel:{details.phone.replace(/[^\d+]/g, '')}"
                        class="flex items-center gap-4 py-4 transition-colors duration-300 outline-none hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {@render icon(
                            'M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
                        )}
                        {details.phone}
                    </a>
                {/if}
                {#if details.address}
                    <p class="flex items-center gap-4 py-4">
                        {@render icon(
                            'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
                        )}
                        {details.address}
                    </p>
                {/if}
            </address>
        {/if}
    </div>

    <form
        {action}
        {method}
        {onsubmit}
        class="flex flex-col gap-5 rounded-[calc(var(--radius)*2.5)] bg-muted p-5 sm:p-8"
    >
        <div class="grid gap-5 sm:grid-cols-2">
            <Field.Field
                data-invalid={errors.name ? true : undefined}
                class="gap-2"
            >
                <Field.Label for="{uid}-name" class="px-1">
                    {nameLabel}
                </Field.Label>
                <Input
                    id="{uid}-name"
                    name="name"
                    autocomplete="name"
                    required
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name
                        ? `${uid}-name-error`
                        : undefined}
                    class="bg-background dark:bg-background"
                />
                {@render fieldError('name')}
            </Field.Field>
            <Field.Field
                data-invalid={errors.email ? true : undefined}
                class="gap-2"
            >
                <Field.Label for="{uid}-email" class="px-1">
                    {emailLabel}
                </Field.Label>
                <Input
                    id="{uid}-email"
                    type="email"
                    name="email"
                    autocomplete="email"
                    required
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email
                        ? `${uid}-email-error`
                        : undefined}
                    class="bg-background dark:bg-background"
                />
                {@render fieldError('email')}
            </Field.Field>
        </div>
        <Field.Field
            data-invalid={errors.message ? true : undefined}
            class="gap-2"
        >
            <Field.Label for="{uid}-message" class="px-1">
                {messageLabel}
            </Field.Label>
            <Textarea
                id="{uid}-message"
                name="message"
                rows={5}
                required
                aria-invalid={errors.message ? 'true' : undefined}
                aria-describedby={errors.message
                    ? `${uid}-message-error`
                    : undefined}
                class="min-h-36 bg-background dark:bg-background"
            />
            {@render fieldError('message')}
        </Field.Field>
        <Button type="submit" disabled={processing} class="self-start">
            {submitLabel}
        </Button>
        {#if note}
            <p class="text-sm text-muted-foreground">{note}</p>
        {/if}
    </form>
</section>
