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
    class={cn(
        'group/next mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="mb-10 sm:mb-12">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <div
        class="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16"
    >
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
        </form>
        <div class="lg:py-8">
            <Heading as="h3" class="mb-8 text-lg/snug font-medium">
                {stepsTitle}
            </Heading>
            <ol
                role="list"
                class="relative flex flex-col gap-10 pb-6 before:absolute before:top-2 before:bottom-0 before:left-[7px] before:w-0.5 before:bg-border before:mask-b-from-60% after:absolute after:top-2 after:bottom-0 after:left-[7px] after:w-0.5 after:bg-primary after:mask-b-from-60% after:[clip-path:inset(0_0_100%_0)] group-has-[form:valid]/next:after:[clip-path:inset(0)] motion-safe:after:transition-[clip-path] motion-safe:after:duration-[calc(1200ms*var(--motion-tempo,1))] motion-safe:after:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
            >
                {#each steps as step, i (i)}
                    <li
                        data-tlxk="contact-next-step"
                        style:--i={i}
                        class="relative pl-10 before:absolute before:top-1 before:left-0 before:z-1 before:size-4 before:rounded-full before:border-2 before:border-muted-foreground before:bg-background before:transition-colors before:delay-[calc(var(--i)*140ms)] before:duration-500 group-has-[form:valid]/next:before:border-primary group-has-[form:valid]/next:before:bg-primary"
                    >
                        <p class="leading-snug font-medium">{step.title}</p>
                        <p class="mt-1 text-pretty text-muted-foreground">
                            {step.description}
                        </p>
                    </li>
                {/each}
            </ol>
        </div>
    </div>
</section>
