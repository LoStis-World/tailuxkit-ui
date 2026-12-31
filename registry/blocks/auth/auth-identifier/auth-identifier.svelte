<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AuthIdentifierLink = { label: string; href: string };

    export type AuthIdentifierStep = 'identifier' | 'password';

    export type AuthIdentifierProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        step?: AuthIdentifierStep;
        email?: string;
        identifierAction?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<Record<'email' | 'password', string>>;
        processing?: boolean;
        stepLabel?: string;
        emailLabel?: string;
        passwordLabel?: string;
        continueLabel?: string;
        change?: AuthIdentifierLink;
        forgot?: AuthIdentifierLink | null;
        rememberLabel?: string | null;
        submitLabel?: string;
        footerText?: string;
        footerLink?: AuthIdentifierLink | null;
    };
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import * as Field from '@/components/ui/field';
    import { Heading } from '@/components/heading';
    import { Checkbox } from '@/components/checkbox';
    import { PasswordInput } from '@/components/password-input';

    let {
        ref = $bindable(null),
        title = 'Log in',
        description = 'Start with your email. You enter the password on the next step.',
        step = $bindable('identifier'),
        email = $bindable(''),
        identifierAction,
        action = '#',
        method = 'post',
        onsubmit,
        errors = {},
        processing = false,
        stepLabel = 'Step',
        emailLabel = 'Email',
        passwordLabel = 'Password',
        continueLabel = 'Continue',
        change = { label: 'Change', href: '#' },
        forgot = { label: 'Forgot it?', href: '#' },
        rememberLabel = 'Keep me logged in',
        submitLabel = 'Log in',
        footerText = 'No account yet?',
        footerLink = { label: 'Sign up', href: '#' },
        class: className,
        ...restProps
    }: AuthIdentifierProps = $props();

    const uid = $props.id();

    let form = $state<HTMLFormElement | null>(null);

    async function goTo(next: AuthIdentifierStep, focusId: string) {
        step = next;
        await tick();
        form?.querySelector<HTMLInputElement>(`#${focusId}`)?.focus();
    }

    function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
        if (step === 'identifier') {
            event.preventDefault();
            goTo('password', `${uid}-password`);

            return;
        }

        onsubmit?.call(event.currentTarget, event);
    }

    function back(event: MouseEvent) {
        event.preventDefault();
        goTo('identifier', `${uid}-email`);
    }
</script>

{#snippet fieldError(name: 'email' | 'password')}
    <Field.Error
        id="{uid}-{name}-error"
        errors={errors[name] ? [{ message: errors[name] }] : undefined}
    />
{/snippet}

<section
    bind:this={ref}
    data-tlxk="auth-identifier"
    {...restProps}
    class={cn('grid place-items-center px-4 py-20 sm:py-28', className)}
>
    <div
        class="w-full max-w-md rounded-[calc(var(--radius)*2.5)] bg-muted p-6 sm:p-10"
    >
        <div class="mb-6 flex items-center gap-3">
            <div aria-hidden="true" class="flex flex-1 gap-1.5">
                <span class="h-1.5 flex-1 rounded-full bg-primary"></span>
                <span
                    class={cn(
                        'h-1.5 flex-1 rounded-full bg-foreground/12 after:block after:h-full after:origin-left after:rounded-full after:bg-primary after:transition-[scale] after:duration-700 after:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:after:transition-none',
                        step !== 'password' && 'after:scale-x-0',
                    )}
                ></span>
            </div>
            <p class="text-muted-foreground tabular-nums">
                {stepLabel}
                {step === 'password' ? 2 : 1}/2
            </p>
        </div>

        <header class="mb-6 grid gap-1.5">
            <Heading as="h1" class="mb-0 text-3xl">{title}</Heading>
            {#if description}
                <p class="text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </header>

        <form
            bind:this={form}
            action={step === 'identifier'
                ? (identifierAction ?? action)
                : action}
            {method}
            onsubmit={submit}
            class="grid gap-5"
        >
            {#if step === 'identifier'}
                <Field.Field
                    data-invalid={errors.email ? true : undefined}
                    class="gap-2"
                >
                    <Field.Label for="{uid}-email">
                        {emailLabel}
                    </Field.Label>
                    <Input
                        id="{uid}-email"
                        type="email"
                        name="email"
                        autocomplete="username webauthn"
                        required
                        bind:value={email}
                        aria-invalid={errors.email ? 'true' : undefined}
                        aria-describedby={errors.email
                            ? `${uid}-email-error`
                            : undefined}
                        class="rounded-[calc(var(--radius)*1.25)] bg-background dark:bg-background"
                    />
                    {@render fieldError('email')}
                </Field.Field>
                <Button type="submit" class="w-full">
                    {continueLabel}
                </Button>
            {:else}
                <div
                    class="flex items-center gap-3 rounded-full bg-background py-1.5 ps-1.5 pe-5"
                >
                    <span
                        aria-hidden="true"
                        class="grid size-9 shrink-0 place-items-center rounded-full bg-primary font-medium text-primary-foreground uppercase"
                    >
                        {email.charAt(0) || '@'}
                    </span>
                    <label for="{uid}-email-shown" class="sr-only">
                        {emailLabel}
                    </label>
                    <input
                        id="{uid}-email-shown"
                        type="email"
                        name="email"
                        autocomplete="username"
                        readonly
                        value={email}
                        aria-invalid={errors.email ? 'true' : undefined}
                        aria-describedby={errors.email
                            ? `${uid}-email-error`
                            : undefined}
                        class="min-w-0 flex-1 truncate bg-transparent outline-none"
                    />
                    <a
                        href={change.href}
                        onclick={back}
                        class="shrink-0 rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {change.label}
                    </a>
                </div>
                {@render fieldError('email')}
                <Field.Field
                    data-invalid={errors.password ? true : undefined}
                    class="gap-2"
                >
                    <div class="flex items-center justify-between gap-2">
                        <Field.Label for="{uid}-password">
                            {passwordLabel}
                        </Field.Label>
                        {#if forgot}
                            <a
                                href={forgot.href}
                                class="rounded-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                {forgot.label}
                            </a>
                        {/if}
                    </div>
                    <PasswordInput
                        id="{uid}-password"
                        name="password"
                        required
                        aria-invalid={errors.password ? 'true' : undefined}
                        aria-describedby={errors.password
                            ? `${uid}-password-error`
                            : undefined}
                        class="[&_input]:rounded-[calc(var(--radius)*1.25)] [&_input]:bg-background dark:[&_input]:bg-background"
                    />
                    {@render fieldError('password')}
                </Field.Field>
                {#if rememberLabel}
                    <label class="flex items-center gap-2.5">
                        <Checkbox name="remember" value="1" />
                        {rememberLabel}
                    </label>
                {/if}
                <Button type="submit" disabled={processing} class="w-full">
                    {submitLabel}
                </Button>
            {/if}
        </form>

        {#if footerLink}
            <p class="mt-6 text-muted-foreground">
                {footerText}
                <a
                    href={footerLink.href}
                    class="rounded-sm font-medium text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {footerLink.label}
                </a>
            </p>
        {/if}
    </div>
</section>
