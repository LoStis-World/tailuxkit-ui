<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AuthSwitchLink = { label: string; href: string };

    export type AuthSwitchMode = 'login' | 'register';

    export type AuthSwitchProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        mode?: AuthSwitchMode;
        modeLabel?: string;
        loginTab?: string;
        registerTab?: string;
        loginDescription?: string;
        registerDescription?: string;
        loginAction?: string;
        registerAction?: string;
        method?: 'get' | 'post';
        onlogin?: HTMLFormAttributes['onsubmit'];
        onregister?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<Record<'name' | 'email' | 'password', string>>;
        processing?: boolean;
        nameLabel?: string;
        emailLabel?: string;
        passwordLabel?: string;
        newPasswordLabel?: string;
        newPasswordHint?: string;
        forgot?: AuthSwitchLink | null;
        rememberLabel?: string | null;
        loginLabel?: string;
        registerLabel?: string;
        terms?: AuthSwitchLink | null;
        termsText?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import * as Field from '@/components/ui/field';
    import { Heading } from '@/components/heading';
    import { Checkbox } from '@/components/checkbox';
    import { PasswordInput } from '@/components/password-input';
    import { SegmentedControl } from '@/components/segmented-control';

    let {
        ref = $bindable(null),
        title = 'Your account',
        mode = $bindable('login'),
        modeLabel = 'Log in or sign up',
        loginTab = 'Log in',
        registerTab = 'Sign up',
        loginDescription = 'Welcome back. Log in with your email and password.',
        registerDescription = 'New here? An account takes less than a minute.',
        loginAction = '#',
        registerAction = '#',
        method = 'post',
        onlogin,
        onregister,
        errors = {},
        processing = false,
        nameLabel = 'Name',
        emailLabel = 'Email',
        passwordLabel = 'Password',
        newPasswordLabel = 'Choose a password',
        newPasswordHint = 'At least 12 characters.',
        forgot = { label: 'Forgot it?', href: '#' },
        rememberLabel = 'Keep me logged in',
        loginLabel = 'Log in',
        registerLabel = 'Create account',
        terms = { label: 'terms', href: '#' },
        termsText = 'By signing up you agree to our',
        class: className,
        ...restProps
    }: AuthSwitchProps = $props();

    const uid = $props.id();

    const loginErrors = $derived<typeof errors>(mode === 'login' ? errors : {});
    const registerErrors = $derived<typeof errors>(
        mode === 'register' ? errors : {},
    );
</script>

{#snippet fieldError(id: string, message: string | undefined)}
    <Field.Error {id} errors={message ? [{ message }] : undefined} />
{/snippet}

<section
    bind:this={ref}
    data-tlxk="auth-switch"
    {...restProps}
    class={cn('grid place-items-center px-4 py-20 sm:py-28', className)}
>
    <div
        class="group/auth w-full max-w-md rounded-[calc(var(--radius)*2.5)] bg-muted p-6 sm:p-10"
    >
        <Heading as="h1" class="mb-6 text-center text-3xl">{title}</Heading>

        <SegmentedControl
            label={modeLabel}
            name="{uid}-mode"
            bind:value={mode}
            options={[
                { value: 'login', label: loginTab },
                { value: 'register', label: registerTab },
            ]}
            class="mb-6 w-full"
        />

        <form
            action={loginAction}
            {method}
            onsubmit={onlogin}
            class="grid gap-5 group-has-[input[value=register]:checked]/auth:hidden"
        >
            <p class="text-pretty text-muted-foreground">
                {loginDescription}
            </p>
            <Field.Field
                data-invalid={loginErrors.email ? true : undefined}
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
                    aria-invalid={loginErrors.email ? 'true' : undefined}
                    aria-describedby={loginErrors.email
                        ? `${uid}-email-error`
                        : undefined}
                    class="rounded-[calc(var(--radius)*1.25)] bg-background dark:bg-background"
                />
                {@render fieldError(`${uid}-email-error`, loginErrors.email)}
            </Field.Field>
            <Field.Field
                data-invalid={loginErrors.password ? true : undefined}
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
                    aria-invalid={loginErrors.password ? 'true' : undefined}
                    aria-describedby={loginErrors.password
                        ? `${uid}-password-error`
                        : undefined}
                    class="[&_input]:rounded-[calc(var(--radius)*1.25)] [&_input]:bg-background dark:[&_input]:bg-background"
                />
                {@render fieldError(
                    `${uid}-password-error`,
                    loginErrors.password,
                )}
            </Field.Field>
            {#if rememberLabel}
                <label class="flex items-center gap-2.5">
                    <Checkbox name="remember" value="1" />
                    {rememberLabel}
                </label>
            {/if}
            <Button type="submit" disabled={processing} class="w-full">
                {loginLabel}
            </Button>
        </form>

        <form
            action={registerAction}
            {method}
            onsubmit={onregister}
            class="hidden gap-4 group-has-[input[value=register]:checked]/auth:grid"
        >
            <p class="text-pretty text-muted-foreground">
                {registerDescription}
            </p>
            <Field.Field
                data-invalid={registerErrors.name ? true : undefined}
                class="gap-2"
            >
                <Field.Label for="{uid}-name">
                    {nameLabel}
                </Field.Label>
                <Input
                    id="{uid}-name"
                    name="name"
                    autocomplete="name"
                    required
                    aria-invalid={registerErrors.name ? 'true' : undefined}
                    aria-describedby={registerErrors.name
                        ? `${uid}-name-error`
                        : undefined}
                    class="rounded-[calc(var(--radius)*1.25)] bg-background dark:bg-background"
                />
                {@render fieldError(`${uid}-name-error`, registerErrors.name)}
            </Field.Field>
            <Field.Field
                data-invalid={registerErrors.email ? true : undefined}
                class="gap-2"
            >
                <Field.Label for="{uid}-register-email">
                    {emailLabel}
                </Field.Label>
                <Input
                    id="{uid}-register-email"
                    type="email"
                    name="email"
                    autocomplete="email"
                    required
                    aria-invalid={registerErrors.email ? 'true' : undefined}
                    aria-describedby={registerErrors.email
                        ? `${uid}-register-email-error`
                        : undefined}
                    class="rounded-[calc(var(--radius)*1.25)] bg-background dark:bg-background"
                />
                {@render fieldError(
                    `${uid}-register-email-error`,
                    registerErrors.email,
                )}
            </Field.Field>
            <Field.Field
                data-invalid={registerErrors.password ? true : undefined}
                class="gap-2"
            >
                <Field.Label for="{uid}-new-password">
                    {newPasswordLabel}
                </Field.Label>
                <PasswordInput
                    id="{uid}-new-password"
                    name="password"
                    autocomplete="new-password"
                    required
                    aria-invalid={registerErrors.password ? 'true' : undefined}
                    aria-describedby={registerErrors.password
                        ? `${uid}-new-password-error`
                        : `${uid}-new-password-hint`}
                    class="[&_input]:rounded-[calc(var(--radius)*1.25)] [&_input]:bg-background dark:[&_input]:bg-background"
                />
                <Field.Description id="{uid}-new-password-hint">
                    {newPasswordHint}
                </Field.Description>
                {@render fieldError(
                    `${uid}-new-password-error`,
                    registerErrors.password,
                )}
            </Field.Field>
            <Button type="submit" disabled={processing} class="w-full">
                {registerLabel}
            </Button>
            {#if terms}
                <p class="text-center text-pretty text-muted-foreground">
                    {termsText}
                    <a
                        href={terms.href}
                        class="rounded-sm underline underline-offset-4 outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {terms.label}
                    </a>.
                </p>
            {/if}
        </form>
    </div>
</section>
