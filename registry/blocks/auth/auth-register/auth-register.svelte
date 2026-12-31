<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { PasswordRule } from '@/components/password-strength';

    export type AuthRegisterLink = { label: string; href: string };

    export type AuthRegisterProvider = { label: string; href: string };

    export type AuthRegisterProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        providers?: AuthRegisterProvider[];
        providerIcon?: Snippet<[AuthRegisterProvider]>;
        dividerLabel?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<
            Record<'name' | 'email' | 'password' | 'terms', string>
        >;
        processing?: boolean;
        nameLabel?: string;
        emailLabel?: string;
        passwordLabel?: string;
        minLength?: number;
        rules?: PasswordRule[];
        strengthLabel?: string;
        termsText?: string;
        terms?: AuthRegisterLink | null;
        submitLabel?: string;
        footerText?: string;
        footerLink?: AuthRegisterLink | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button, buttonVariants } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import * as Field from '@/components/ui/field';
    import { Heading } from '@/components/heading';
    import { Checkbox } from '@/components/checkbox';
    import { PasswordInput } from '@/components/password-input';
    import { PasswordStrength } from '@/components/password-strength';

    let {
        ref = $bindable(null),
        title = 'Create your account',
        description = 'One account for every project. You can delete it at any time.',
        providers = [
            { label: 'GitHub', href: '#' },
            { label: 'Google', href: '#' },
        ],
        providerIcon,
        dividerLabel = 'or with email',
        action = '#',
        method = 'post',
        onsubmit,
        errors = {},
        processing = false,
        nameLabel = 'Name',
        emailLabel = 'Email',
        passwordLabel = 'Password',
        minLength = 12,
        rules = [
            {
                label: `At least ${minLength} characters`,
                test: (password: string) => password.length >= minLength,
            },
            {
                label: 'A number or a symbol',
                test: (password: string) => /[^\p{L}]/u.test(password),
            },
        ],
        strengthLabel = 'Password strength',
        termsText = 'I agree to the',
        terms = { label: 'terms of use', href: '#' },
        submitLabel = 'Create account',
        footerText = 'Already have an account?',
        footerLink = { label: 'Log in', href: '#' },
        class: className,
        ...restProps
    }: AuthRegisterProps = $props();

    const uid = $props.id();

    let name = $state('');
    let email = $state('');
    let password = $state('');
</script>

{#snippet fieldError(name: 'name' | 'email' | 'password' | 'terms')}
    <Field.Error
        id="{uid}-{name}-error"
        errors={errors[name] ? [{ message: errors[name] }] : undefined}
    />
{/snippet}

<section
    bind:this={ref}
    data-tlxk="auth-register"
    {...restProps}
    class={cn('grid place-items-center px-4 py-20 sm:py-28', className)}
>
    <div
        class="w-full max-w-lg rounded-[calc(var(--radius)*2.5)] bg-muted p-6 sm:p-10"
    >
        <header class="mb-8 grid gap-1.5">
            <Heading as="h1" class="mb-0 text-3xl">{title}</Heading>
            {#if description}
                <p class="text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </header>

        {#if providers.length}
            <div class="grid gap-2 sm:grid-cols-2">
                {#each providers as provider (provider.label)}
                    <a
                        href={provider.href}
                        class={buttonVariants({
                            variant: 'outline',
                            class: 'w-full bg-background',
                        })}
                    >
                        {@render providerIcon?.(provider)}
                        {provider.label}
                    </a>
                {/each}
            </div>
            <p
                class="my-6 flex items-center gap-3 text-muted-foreground before:h-px before:flex-1 before:bg-foreground/15 after:h-px after:flex-1 after:bg-foreground/15"
            >
                {dividerLabel}
            </p>
        {/if}

        <form {action} {method} {onsubmit} class="grid gap-5">
            <Field.Field
                data-invalid={errors.name ? true : undefined}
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
                    bind:value={name}
                    aria-invalid={errors.name ? 'true' : undefined}
                    aria-describedby={errors.name
                        ? `${uid}-name-error`
                        : undefined}
                    class="rounded-[calc(var(--radius)*1.25)] bg-background dark:bg-background"
                />
                {@render fieldError('name')}
            </Field.Field>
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
                    autocomplete="email"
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
            <Field.Field
                data-invalid={errors.password ? true : undefined}
                class="gap-3"
            >
                <Field.Label for="{uid}-password">
                    {passwordLabel}
                </Field.Label>
                <PasswordInput
                    id="{uid}-password"
                    name="password"
                    autocomplete="new-password"
                    minlength={minLength}
                    required
                    bind:value={password}
                    aria-invalid={errors.password ? 'true' : undefined}
                    aria-describedby="{uid}-strength{errors.password
                        ? ` ${uid}-password-error`
                        : ''}"
                    class="[&_input]:rounded-[calc(var(--radius)*1.25)] [&_input]:bg-background dark:[&_input]:bg-background"
                />
                <PasswordStrength
                    id="{uid}-strength"
                    value={password}
                    known={[name, email]}
                    label={strengthLabel}
                    {rules}
                />
                {@render fieldError('password')}
            </Field.Field>
            <Field.Field
                data-invalid={errors.terms ? true : undefined}
                class="gap-2"
            >
                {#if terms}
                    <label class="flex items-start gap-2.5">
                        <Checkbox
                            name="terms"
                            value="1"
                            required
                            aria-invalid={errors.terms ? 'true' : undefined}
                            aria-describedby={errors.terms
                                ? `${uid}-terms-error`
                                : undefined}
                        />
                        <span>
                            {termsText}
                            <a
                                href={terms.href}
                                class="rounded-sm font-medium underline underline-offset-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                {terms.label}
                            </a>.
                        </span>
                    </label>
                {/if}
                {@render fieldError('terms')}
            </Field.Field>
            <Button type="submit" disabled={processing} class="w-full">
                {submitLabel}
            </Button>
        </form>

        {#if footerLink}
            <p class="mt-8 text-muted-foreground">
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
