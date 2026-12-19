<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactSentenceDetail = {
        label: string;
        value: string;
        href?: string;
    };

    export type ContactSentenceProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        greeting?: string;
        nameText?: string;
        companyText?: string;
        emailText?: string;
        topicText?: string;
        messageText?: string;
        topics?: string[];
        details?: ContactSentenceDetail[];
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<Record<'name' | 'email' | 'message', string>>;
        processing?: boolean;
        submitLabel?: string;
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Textarea } from '@/components/ui/textarea';
    import { InlineInput } from '@/components/inline-input';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Start a project',
        greeting = 'Hi Northfold team,',
        nameText = 'my name is',
        companyText = 'and I work at',
        emailText = 'You can reach me at',
        topicText = 'I would like to talk about',
        messageText = 'and here is a little more:',
        topics = ['A new brand', 'Packaging', 'A website', 'Something else'],
        details = [
            {
                label: 'Email',
                value: 'hello@example.com',
                href: 'mailto:hello@example.com',
            },
            { label: 'Phone', value: '+1 555 0100', href: 'tel:+15550100' },
            { label: 'Studio', value: 'Rua das Flores 12, Lisbon' },
        ],
        action = '#',
        method = 'post',
        onsubmit,
        errors = {},
        processing = false,
        submitLabel = 'Send',
        note = 'We answer within two working days.',
        class: className,
        ...restProps
    }: ContactSentenceProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="contact-sentence"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="grid gap-14 lg:grid-cols-[1fr_16rem]">
        <div>
            <Heading id="{uid}-title" as="h2" class="mb-10">{title}</Heading>

            <form
                {action}
                {method}
                {onsubmit}
                class="font-heading text-[clamp(1.5rem,1.1rem+1.6vw,2.4rem)]/[1.6] text-pretty"
            >
                <span>{greeting}</span>
                <label>
                    {nameText}
                    <InlineInput
                        name="name"
                        aria-invalid={errors.name ? 'true' : undefined}
                        aria-describedby={errors.name
                            ? `${uid}-name-error`
                            : undefined}
                        autocomplete="name"
                        required
                        placeholder="your name"
                    />
                </label>
                <label>
                    {companyText}
                    <InlineInput
                        name="company"
                        autocomplete="organization"
                        placeholder="company"
                    />.
                </label>
                <label>
                    {emailText}
                    <InlineInput
                        name="email"
                        aria-invalid={errors.email ? 'true' : undefined}
                        aria-describedby={errors.email
                            ? `${uid}-email-error`
                            : undefined}
                        type="email"
                        autocomplete="email"
                        required
                        placeholder="email address"
                    />.
                </label>
                <span id="{uid}-topics">{topicText}</span>
                <span
                    role="radiogroup"
                    aria-labelledby="{uid}-topics"
                    class="mx-1 inline-flex flex-wrap gap-2 align-middle"
                >
                    {#each topics as topic, i (topic)}
                        <label
                            class="cursor-pointer rounded-full border px-4 py-1 text-base transition-colors hover:border-foreground/40 has-checked:border-primary has-checked:bg-primary has-checked:text-primary-foreground has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
                        >
                            <input
                                type="radio"
                                name="topic"
                                value={topic}
                                checked={i === 0}
                                class="sr-only"
                            />
                            {topic}
                        </label>
                    {/each}
                </span>
                <label class="mt-2 block">
                    {messageText}
                    <Textarea
                        name="message"
                        placeholder="A few words about the project"
                        aria-invalid={errors.message ? 'true' : undefined}
                        aria-describedby={errors.message
                            ? `${uid}-message-error`
                            : undefined}
                        class="mt-4 min-h-24 rounded-[calc(var(--radius)*1.5)] border-2 bg-transparent p-4 text-base placeholder:text-muted-foreground/60 focus-visible:border-primary focus-visible:ring-0 md:text-base dark:bg-transparent"
                    />
                </label>
                {#if errors.name || errors.email || errors.message}
                    <ul
                        class="mt-6 flex flex-col gap-1 text-base text-destructive"
                    >
                        {#each ['name', 'email', 'message'] as const as name (name)}
                            {#if errors[name]}
                                <li id="{uid}-{name}-error">{errors[name]}</li>
                            {/if}
                        {/each}
                    </ul>
                {/if}
                <div class="mt-8 flex flex-wrap items-center gap-4">
                    <Button type="submit" size="lg" disabled={processing}>
                        {submitLabel}
                    </Button>
                    {#if note}
                        <p class="text-sm text-muted-foreground">{note}</p>
                    {/if}
                </div>
            </form>
        </div>

        {#if details.length}
            <dl
                class="flex flex-col gap-6 border-t pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
            >
                {#each details as detail (detail.label)}
                    <div>
                        <dt class="text-sm text-muted-foreground">
                            {detail.label}
                        </dt>
                        <dd class="mt-1 font-medium">
                            {#if detail.href}
                                <a
                                    href={detail.href}
                                    class="underline-offset-4 hover:underline"
                                >
                                    {detail.value}
                                </a>
                            {:else}
                                {detail.value}
                            {/if}
                        </dd>
                    </div>
                {/each}
            </dl>
        {/if}
    </div>
</section>
