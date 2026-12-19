<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactNextStep = { title: string; description: string };

    export type ContactNextProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        eyebrow?: string;
        title?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<Record<'name' | 'email' | 'message', string>>;
        processing?: boolean;
        nameLabel?: string;
        emailLabel?: string;
        messageLabel?: string;
        submitLabel?: string;
        stepsTitle?: string;
        steps?: ContactNextStep[];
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
        title = 'Start with a message',
        action = '#',
        method = 'post',
        onsubmit,
        errors = {},
        processing = false,
        nameLabel = 'Name',
        emailLabel = 'Email',
        messageLabel = 'What are you working on?',
        submitLabel = 'Send',
        stepsTitle = 'What happens next',
        steps = [
            {
                title: 'We reply within a day',
                description:
                    'A real person reads your message and answers with a few questions.',
            },
            {
                title: 'A short call',
                description:
                    'Thirty minutes to understand the project and who is involved.',
            },
            {
                title: 'A proposal in a week',
                description:
                    'Scope, timeline and a fixed price. No obligation.',
            },
        ],
        class: className,
        ...restProps
    }: ContactNextProps = $props();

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
    data-tlxk="contact-next"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <div
        class="grid overflow-clip rounded-3xl border lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
    >
        <form
            {action}
            {method}
            {onsubmit}
            class="flex flex-col gap-5 bg-card p-6 text-card-foreground sm:p-8"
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
        <div class="bg-muted p-6 sm:p-8">
            <Heading
                as="h3"
                class="mb-6 text-sm font-medium text-muted-foreground"
            >
                {stepsTitle}
            </Heading>
            <ol class="flex flex-col gap-6">
                {#each steps as step, i (step.title)}
                    <li data-tlxk="contact-next-step" class="flex gap-4">
                        <span
                            aria-hidden="true"
                            class="grid size-8 shrink-0 place-items-center rounded-full bg-foreground tabular-nums text-xs text-background"
                        >
                            {i + 1}
                        </span>
                        <div>
                            <p class="font-medium">{step.title}</p>
                            <p
                                class="mt-1 text-sm text-pretty text-muted-foreground"
                            >
                                {step.description}
                            </p>
                        </div>
                    </li>
                {/each}
            </ol>
        </div>
    </div>
</section>
