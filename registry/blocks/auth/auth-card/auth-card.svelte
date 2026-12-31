<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AuthLink = { label: string; href: string };

    export type AuthProvider = { label: string; href: string };

    export type AuthCardProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        providers?: AuthProvider[];
        providerIcon?: Snippet<[AuthProvider]>;
        dividerLabel?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<Record<'email' | 'password', string>>;
        processing?: boolean;
        emailLabel?: string;
        passwordLabel?: string;
        forgot?: AuthLink | null;
        rememberLabel?: string | null;
        submitLabel?: string;
        passkeyLabel?: string;
        onpasskey?: () => void;
        footerText?: string;
        footerLink?: AuthLink | null;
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

    let {
        ref = $bindable(null),
        title = 'Log in',
        description = 'Welcome back. Pick how you want to sign in.',
        providers = [
            { label: 'GitHub', href: '#' },
            { label: 'Google', href: '#' },
        ],
        providerIcon,
        dividerLabel = 'or',
        action = '#',
        method = 'post',
        onsubmit,
        errors = {},
        processing = false,
        emailLabel = 'Email',
        passwordLabel = 'Password',
        forgot = { label: 'Forgot it?', href: '#' },
        rememberLabel = 'Keep me logged in',
        submitLabel = 'Log in',
        passkeyLabel = 'Use a passkey',
        onpasskey,
        footerText = 'No account yet?',
        footerLink = { label: 'Sign up', href: '#' },
        class: className,
        ...restProps
    }: AuthCardProps = $props();

    const uid = $props.id();
</script>

{#snippet fieldError(name: 'email' | 'password')}
    <Field.Error
        id="{uid}-{name}-error"
        errors={errors[name] ? [{ message: errors[name] }] : undefined}
    />
{/snippet}

<section
    bind:this={ref}
    data-tlxk="auth-card"
    {...restProps}
    class={cn('grid place-items-center px-4 py-20 sm:py-28', className)}
>
    <div
        class="w-full max-w-md rounded-[calc(var(--radius)*2.5)] bg-muted p-6 sm:p-10"
    >
        <header class="mb-6 grid gap-1.5 text-center">
            <Heading as="h1" class="mb-0 text-3xl">{title}</Heading>
            {#if description}
                <p class="text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </header>

        {#if providers.length}
            <div class="grid gap-2">
                {#each providers as provider (provider.label)}
                    <a
                        href={provider.href}
                        class={buttonVariants({
                            variant: 'outline',
                            class: 'w-full bg-background',
                        })}
                    >
                        {@render providerIcon?.(provider)}
                        Continue with {provider.label}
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
        </form>

        {#if onpasskey && passkeyLabel}
            <Button
                type="button"
                variant="ghost"
                onclick={onpasskey}
                class="mt-2 w-full"
            >
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                >
                    <path d="M18.9 7a8 8 0 0 1 1.1 5v1a6 6 0 0 0 .8 3" />
                    <path d="M8 11a4 4 0 0 1 8 0v1a10 10 0 0 0 2 6" />
                    <path d="M12 11v2a14 14 0 0 0 2.5 8" />
                    <path d="M8 15a18 18 0 0 0 1.8 6" />
                    <path
                        d="M4.9 19a22 22 0 0 1 -.9 -7v-1a8 8 0 0 1 12 -6.95"
                    />
                </svg>
                {passkeyLabel}
            </Button>
        {/if}

        {#if footerLink}
            <p class="mt-6 text-center text-muted-foreground">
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
