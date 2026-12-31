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
        processingLabel?: string;
        verified?: boolean;
        verifiedTitle?: string;
        verifiedDescription?: string;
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
        processingLabel = 'Checking…',
        verified = false,
        verifiedTitle = "You're verified",
        verifiedDescription = 'Taking you to your account.',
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
    const invalid = $derived(!!error && !processing);
</script>

<section
    bind:this={ref}
    data-tlxk="auth-code"
    {...restProps}
    class={cn('grid place-items-center px-4 py-20 sm:py-28', className)}
>
    <div
        data-tlxk="auth-code-card"
        data-processing={processing ? '' : undefined}
        data-verified={verified ? '' : undefined}
        class="group/code relative grid w-full max-w-md justify-items-center rounded-[calc(var(--radius)*2.5)] bg-muted p-6 text-center data-verified:*:not-data-[tlxk=auth-code-status]:invisible sm:p-10"
    >
        <span
            aria-hidden="true"
            class="relative mb-4 grid size-18 place-items-center rounded-[calc(var(--radius)*2)] bg-primary text-primary-foreground transition-[border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-processing/code:rounded-[50%] before:absolute before:-inset-1.5 before:rounded-full before:border-2 before:border-primary/20 before:border-t-primary before:opacity-0 before:transition-opacity group-data-processing/code:before:opacity-100 group-data-processing/code:before:delay-150 motion-safe:group-data-processing/code:before:animate-spin"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-9"
            >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
            </svg>
        </span>
        <Heading as="h1" class="mb-2 text-3xl">{title}</Heading>
        <p class="text-pretty text-muted-foreground">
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
                data-invalid={invalid ? true : undefined}
                class="items-center gap-3"
            >
                <Field.Label for="{uid}-code" class="justify-center ">
                    {codeLabel}
                </Field.Label>
                <OtpInput
                    id="{uid}-code"
                    name="code"
                    {length}
                    autosubmit={autosubmit && !processing}
                    required
                    aria-invalid={invalid ? 'true' : undefined}
                    aria-describedby={invalid ? `${uid}-code-error` : undefined}
                    class="**:data-[tlxk=otp-input-cell]:bg-background dark:**:data-[tlxk=otp-input-cell]:bg-background"
                />
                <Field.Error
                    id="{uid}-code-error"
                    errors={error ? [{ message: error }] : undefined}
                    class={processing ? 'invisible' : undefined}
                />
            </Field.Field>
            <Button
                size="lg"
                type="submit"
                disabled={processing}
                class="w-full"
            >
                {processing ? processingLabel : submitLabel}
            </Button>
        </form>

        {#if resendAction}
            <form
                action={resendAction}
                {method}
                onsubmit={onresend}
                class="mt-6 text-muted-foreground"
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
                class="mt-4 rounded-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {change.label}
            </a>
        {/if}

        <div role="status" data-tlxk="auth-code-status">
            {#if verified}
                <div
                    class="absolute inset-0 grid place-content-center justify-items-center gap-1.5 p-6 transition-opacity duration-300 starting:opacity-0"
                >
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="mb-2.5 size-16 rounded-full bg-success p-4 text-success-foreground transition-[scale] duration-300 ease-out motion-safe:starting:scale-90"
                    >
                        <path
                            d="m5 12.5 4.5 4.5L19 7.5"
                            pathLength="1"
                            class="transition-[stroke-dashoffset] delay-150 duration-300 ease-out [stroke-dasharray:1] [stroke-dashoffset:0] motion-safe:starting:[stroke-dashoffset:1]"
                        />
                    </svg>
                    <p class="font-heading text-2xl font-semibold">
                        {verifiedTitle}
                    </p>
                    <p class="text-pretty text-muted-foreground">
                        {verifiedDescription}
                    </p>
                </div>
            {:else if processing}
                <span class="sr-only">{processingLabel}</span>
            {/if}
        </div>
    </div>
</section>
