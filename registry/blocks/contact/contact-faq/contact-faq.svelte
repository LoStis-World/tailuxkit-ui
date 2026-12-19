<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactFaqItem = { question: string; answer: string };

    export type ContactFaqProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        faqTitle?: string;
        faqs?: ContactFaqItem[];
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<Record<'name' | 'email' | 'message', string>>;
        processing?: boolean;
        nameLabel?: string;
        emailLabel?: string;
        messageLabel?: string;
        submitLabel?: string;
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
        title = 'Ask us anything',
        description = 'A person from the workshop answers within one working day.',
        faqTitle = 'Maybe already answered',
        faqs = [
            {
                question: 'Do you collect bikes outside the city?',
                answer: 'Within 15 km of the workshop, yes. Further out we meet you at a train station.',
            },
            {
                question: 'How long does a service take?',
                answer: 'A normal service is back the same day if we collect it before 10.',
            },
            {
                question: 'Do you fix electric bikes?',
                answer: 'Everything except the battery cells, which go back to the maker.',
            },
        ],
        action = '#',
        method = 'post',
        onsubmit,
        errors = {},
        processing = false,
        nameLabel = 'Name',
        emailLabel = 'Email',
        messageLabel = 'Your question',
        submitLabel = 'Send',
        class: className,
        ...restProps
    }: ContactFaqProps = $props();

    const uid = $props.id();
</script>

{#snippet fieldError(name: 'name' | 'email' | 'message')}
    <Field.Error
        id="{uid}-{name}-error"
        errors={errors[name] ? [{ message: errors[name] }] : undefined}
    />
{/snippet}

<section
    bind:this={ref}
    data-tlxk="contact-faq"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>
    <div class="grid gap-10 lg:grid-cols-[3fr_2fr]">
        <form
            {action}
            {method}
            {onsubmit}
            class="flex flex-col gap-5 rounded-[calc(var(--radius)*3)] border bg-card p-6 text-card-foreground sm:p-8"
        >
            <div class="grid gap-5 sm:grid-cols-2">
                <Field.Field
                    data-invalid={errors.name ? true : undefined}
                    class="gap-2"
                >
                    <Field.Label for="{uid}-name">{nameLabel}</Field.Label>
                    <Input
                        id="{uid}-name"
                        name="name"
                        autocomplete="name"
                        required
                        aria-invalid={errors.name ? 'true' : undefined}
                        aria-describedby={errors.name
                            ? `${uid}-name-error`
                            : undefined}
                        class="h-10"
                    />
                    {@render fieldError('name')}
                </Field.Field>
                <Field.Field
                    data-invalid={errors.email ? true : undefined}
                    class="gap-2"
                >
                    <Field.Label for="{uid}-email">{emailLabel}</Field.Label>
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
                        class="h-10"
                    />
                    {@render fieldError('email')}
                </Field.Field>
            </div>
            <Field.Field
                data-invalid={errors.message ? true : undefined}
                class="gap-2"
            >
                <Field.Label for="{uid}-message">{messageLabel}</Field.Label>
                <Textarea
                    id="{uid}-message"
                    name="message"
                    rows={5}
                    required
                    aria-invalid={errors.message ? 'true' : undefined}
                    aria-describedby={errors.message
                        ? `${uid}-message-error`
                        : undefined}
                    class="min-h-32"
                />
                {@render fieldError('message')}
            </Field.Field>
            <Button
                type="submit"
                size="lg"
                disabled={processing}
                class="self-start"
            >
                {submitLabel}
            </Button>
        </form>
        <div>
            <Heading as="h3" class="mb-4 text-base font-semibold">
                {faqTitle}
            </Heading>
            <div class="divide-y border-y">
                {#each faqs as faq (faq.question)}
                    <details
                        name="{uid}-faq"
                        class="group/faq py-4 [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-300 open:details-content:h-auto motion-reduce:details-content:transition-none"
                    >
                        <summary
                            class="flex cursor-pointer list-none items-start justify-between gap-4 font-medium outline-none focus-visible:underline [&::-webkit-details-marker]:hidden"
                        >
                            {faq.question}
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                aria-hidden="true"
                                class="mt-0.5 size-4 shrink-0 transition-transform group-open/faq:rotate-45 motion-reduce:transition-none"
                            >
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                        </summary>
                        <p
                            class="pt-2 text-sm text-pretty text-muted-foreground"
                        >
                            {faq.answer}
                        </p>
                    </details>
                {/each}
            </div>
        </div>
    </div>
</section>
