<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AuthPasskeyLink = { label: string; href: string };

    export type AuthPasskeyProvider = { label: string; href: string };

    export type AuthPasskeyProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        passkeyLabel?: string;
        passkeyHint?: string;
        onpasskey?: () => void;
        passkeyError?: string;
        otherLabel?: string;
        open?: boolean;
        providers?: AuthPasskeyProvider[];
        providerIcon?: Snippet<[AuthPasskeyProvider]>;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<Record<'email' | 'password', string>>;
        processing?: boolean;
        emailLabel?: string;
        passwordLabel?: string;
        forgot?: AuthPasskeyLink | null;
        rememberLabel?: string | null;
        submitLabel?: string;
        footerText?: string;
        footerLink?: AuthPasskeyLink | null;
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
        title = 'Welcome back',
        description = 'Log in with the passkey saved on this device. No password to type.',
        passkeyLabel = 'Continue with a passkey',
        passkeyHint = 'Your device asks for your fingerprint, face or screen lock.',
        onpasskey,
        passkeyError,
        otherLabel = 'Other ways to log in',
        open = $bindable(false),
        providers = [
            { label: 'GitHub', href: '#' },
            { label: 'Google', href: '#' },
        ],
        providerIcon,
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
        footerText = 'No account yet?',
        footerLink = { label: 'Sign up', href: '#' },
        class: className,
        ...restProps
    }: AuthPasskeyProps = $props();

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
    data-tlxk="auth-passkey"
    {...restProps}
    class={cn('grid place-items-center px-4 py-20 sm:py-28', className)}
>
    <div
        class="w-full max-w-md rounded-[calc(var(--radius)*2.5)] bg-muted p-6 sm:p-10"
    >
        <header class="grid justify-items-center gap-1.5 text-center">
            <span
                aria-hidden="true"
                class="mb-4 grid size-20 place-items-center rounded-[calc(var(--radius)*2)] bg-primary text-primary-foreground"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="size-11"
                >
                    <path d="M18.9 7a8 8 0 0 1 1.1 5v1a6 6 0 0 0 .8 3" />
                    <path d="M8 11a4 4 0 0 1 8 0v1a10 10 0 0 0 2 6" />
                    <path d="M12 11v2a14 14 0 0 0 2.5 8" />
                    <path d="M8 15a18 18 0 0 0 1.8 6" />
                    <path
                        d="M4.9 19a22 22 0 0 1 -.9 -7v-1a8 8 0 0 1 12 -6.95"
                    />
                </svg>
            </span>
            <Heading as="h1" class="mb-0 text-3xl">{title}</Heading>
            {#if description}
                <p class="text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
        </header>

        <div class="mt-6 grid gap-2 [@media(scripting:none)]:hidden">
            <Button
                type="button"
                disabled={processing}
                onclick={() => onpasskey?.()}
                aria-describedby="{uid}-passkey-hint"
                class="w-full"
            >
                {passkeyLabel}
            </Button>
            <p
                id="{uid}-passkey-hint"
                class="text-center text-pretty text-muted-foreground"
            >
                {passkeyHint}
            </p>
            <p
                aria-live="polite"
                class="text-center text-sm text-destructive empty:hidden"
            >
                {passkeyError ?? ''}
            </p>
        </div>

        <details
            bind:open
            class="group/other mt-6 border-t border-foreground/12 pt-5 [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-600 details-content:ease-[cubic-bezier(0.22,1,0.36,1)] open:details-content:h-auto motion-reduce:details-content:transition-none"
        >
            <summary
                class="flex cursor-pointer list-none items-center justify-between gap-2 rounded-md font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
            >
                {otherLabel}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="size-4 shrink-0 text-muted-foreground transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open/other:rotate-180 motion-reduce:transition-none"
                >
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </summary>

            <div class="grid gap-5 pt-4">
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
                    <Button
                        type="submit"
                        variant="outline"
                        disabled={processing}
                        class="w-full"
                    >
                        {submitLabel}
                    </Button>
                </form>
            </div>
        </details>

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
