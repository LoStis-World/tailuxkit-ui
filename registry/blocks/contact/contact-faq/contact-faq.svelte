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
        formTitle?: string;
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
        description = 'Someone from the studio answers within one working day.',
        faqTitle = 'Asked most often',
        faqs = [
            {
                question: 'What does a new brand cost?',
                answer: 'That depends on the size of the project. You get a fixed price after the first call.',
            },
            {
                question: 'How soon can you start?',
                answer: 'Usually within three weeks. The first call can happen this week.',
            },
            {
                question: 'Do you build the website too?',
                answer: 'Yes. Design and code come from the same team.',
            },
        ],
        formTitle = 'Your question is not here?',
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
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16',
        className,
    )}
>
    <div class="lg:sticky lg:top-24 lg:self-start">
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
    <div class="flex flex-col gap-12">
        <div>
            <Heading as="h3" class="mb-4 text-lg/snug font-medium">
                {faqTitle}
            </Heading>
            <div class="divide-y border-y">
                {#each faqs as faq (faq.question)}
                    <details
                        name="{uid}-faq"
                        class="group/faq [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-[calc(500ms*var(--motion-tempo,1))] details-content:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] open:details-content:h-auto motion-reduce:details-content:transition-none"
                    >
                        <summary
                            class="flex cursor-pointer list-none items-center justify-between gap-6 rounded-sm py-5 leading-snug font-medium transition-colors duration-300 outline-none hover:text-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                        >
                            {faq.question}
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="2"
                                stroke-linecap="round"
                                aria-hidden="true"
                                class="size-5 shrink-0 text-muted-foreground transition-transform duration-500 group-open/faq:rotate-45 motion-reduce:transition-none"
                            >
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                        </summary>
                        <p
                            class="max-w-prose pb-6 text-pretty text-muted-foreground"
                        >
                            {faq.answer}
                        </p>
                    </details>
                {/each}
            </div>
        </div>
        <form
            {action}
            {method}
            {onsubmit}
            aria-labelledby={formTitle ? `${uid}-form` : undefined}
            class="flex flex-col gap-5 rounded-[calc(var(--radius)*2.5)] bg-muted p-5 sm:p-8"
        >
            {#if formTitle}
                <Heading id="{uid}-form" as="h3" class="mb-1 px-1">
                    {formTitle}
                </Heading>
            {/if}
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
        </form>
    </div>
</section>
