<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AuthCodeLink = { label: string; href: string };

    export type AuthCodeProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        email?: string;
        length?: number;
        /** Sends the form once the last digit is in. On by default. */
        autosubmit?: boolean;
        codeLabel?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        error?: string;
        processing?: boolean;
        submitLabel?: string;
        resendText?: string;
        resendLabel?: string;
        resendAction?: string | null;
        onresend?: HTMLFormAttributes['onsubmit'];
        resendStatus?: string;
        change?: AuthCodeLink | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import * as Field from '@/components/ui/field';
    import { Heading } from '@/components/heading';
    import { OtpInput } from '@/components/otp-input';

    let {
        ref = $bindable(null),
        title = 'Check your email',
        description = 'We sent a code to',
        email = 'ada@example.com',
        length = 6,
        autosubmit = true,
        codeLabel = 'Code from the email',
        action = '#',
        method = 'post',
        onsubmit,
        error,
        processing = false,
        submitLabel = 'Confirm',
        resendText = 'No email after a minute?',
        resendLabel = 'Send a new code',
        resendAction = '#',
        onresend,
        resendStatus,
        change = { label: 'Use another email', href: '#' },
        class: className,
        ...restProps
    }: AuthCodeProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="auth-code"
    {...restProps}
    class={cn('grid place-items-center px-4 py-16 sm:py-24', className)}
>
    <div
        class="grid w-full max-w-sm justify-items-center rounded-3xl border bg-card p-6 text-center text-card-foreground shadow-xs sm:p-8"
    >
        <span
            aria-hidden="true"
            class="mb-4 grid size-14 place-items-center rounded-2xl bg-muted text-foreground"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-7"
            >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
            </svg>
        </span>
        <Heading as="h1" class="mb-1.5 text-2xl">{title}</Heading>
        <p class="text-sm text-pretty text-muted-foreground">
            {description}
            {#if email}
                <span class="font-medium break-all text-foreground">
                    {email}
                </span>.
            {/if}
        </p>

        <form
            {action}
            {method}
            {onsubmit}
            class="mt-8 grid w-full justify-items-center gap-4"
        >
            <Field.Field
                data-invalid={error ? true : undefined}
                class="items-center gap-3"
            >
                <Field.Label for="{uid}-code" class="justify-center">
                    {codeLabel}
                </Field.Label>
                <OtpInput
                    id="{uid}-code"
                    name="code"
                    {length}
                    autosubmit={autosubmit && !processing}
                    required
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={error ? `${uid}-code-error` : undefined}
                />
                <Field.Error
                    id="{uid}-code-error"
                    errors={error ? [{ message: error }] : undefined}
                />
            </Field.Field>
            <Button
                type="submit"
                size="lg"
                disabled={processing}
                class="w-full"
            >
                {submitLabel}
            </Button>
        </form>

        {#if resendAction}
            <form
                action={resendAction}
                {method}
                onsubmit={onresend}
                class="mt-6 text-sm text-muted-foreground"
            >
                {resendText}
                <button
                    type="submit"
                    class="rounded-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {resendLabel}
                </button>
            </form>
        {/if}
        <p aria-live="polite" class="mt-2 text-sm empty:hidden">
            {resendStatus ?? ''}
        </p>

        {#if change}
            <a
                href={change.href}
                class="mt-4 rounded-sm text-xs text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {change.label}
            </a>
        {/if}
    </div>
</section>
