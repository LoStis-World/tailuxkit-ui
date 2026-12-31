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
    <div class="grid gap-16">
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
                    class="relative isolate my-4 flex flex-wrap gap-2 [anchor-scope:--contact-sentence] before:pointer-events-none before:absolute before:top-[anchor(--contact-sentence_top,0px)] before:left-[anchor(--contact-sentence_left,0px)] before:z-1 before:hidden before:h-[anchor-size(--contact-sentence_height,0px)] before:w-[anchor-size(--contact-sentence_width,0px)] before:rounded-full before:bg-primary supports-[anchor-scope:--a]:has-checked:before:block motion-safe:before:transition-[top,left,width] motion-safe:before:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                >
                    {#each topics as topic, i (topic)}
                        <label
                            class="relative flex min-h-11 cursor-pointer items-center rounded-full bg-muted px-5 font-sans text-base font-medium transition-colors duration-300 not-supports-[anchor-scope:--a]:has-checked:bg-primary hover:not-has-checked:bg-primary/15 has-checked:text-primary-foreground has-checked:[anchor-name:--contact-sentence] has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50"
                        >
                            <input
                                type="radio"
                                name="topic"
                                value={topic}
                                checked={i === 0}
                                class="sr-only"
                            />
                            <span class="relative z-2">{topic}</span>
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
                        class="mt-4 min-h-32 rounded-[calc(var(--radius)*1.6)] border-transparent bg-muted px-5 py-4 font-sans text-base placeholder:text-muted-foreground md:text-base dark:bg-muted"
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
                    <Button
                        size="lg"
                        type="submit"
                        disabled={processing}
                        class=""
                    >
                        {submitLabel}
                    </Button>
                    {#if note}
                        <p class="font-sans text-base text-muted-foreground">
                            {note}
                        </p>
                    {/if}
                </div>
            </form>
        </div>

        {#if details.length}
            <dl
                class="grid gap-x-8 gap-y-6 border-t pt-8 sm:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]"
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
                                    class="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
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
