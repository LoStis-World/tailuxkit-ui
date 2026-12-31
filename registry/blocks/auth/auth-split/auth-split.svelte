<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AuthSplitLink = { label: string; href: string };

    export type AuthSplitProvider = { label: string; href: string };

    export type AuthSplitQuote = { text: string; name: string; role?: string };

    export type AuthSplitProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        providers?: AuthSplitProvider[];
        providerIcon?: Snippet<[AuthSplitProvider]>;
        dividerLabel?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<Record<'email' | 'password', string>>;
        processing?: boolean;
        emailLabel?: string;
        passwordLabel?: string;
        forgot?: AuthSplitLink | null;
        rememberLabel?: string | null;
        submitLabel?: string;
        footerText?: string;
        footerLink?: AuthSplitLink | null;
        image?: PictureSource;
        imageAlt?: string;
        media?: Snippet;
        quote?: AuthSplitQuote | null;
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
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'Log in to your workspace',
        description = 'Pick up where your team left off.',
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
        emailLabel = 'Email',
        passwordLabel = 'Password',
        forgot = { label: 'Forgot it?', href: '#' },
        rememberLabel = 'Keep me logged in',
        submitLabel = 'Log in',
        footerText = 'No account yet?',
        footerLink = { label: 'Sign up', href: '#' },
        image,
        imageAlt = '',
        media,
        quote = {
            text: 'We moved three teams over in a week. Nobody asked how to log in twice.',
            name: 'Mara Lindqvist',
            role: 'Head of Operations',
        },
        class: className,
        ...restProps
    }: AuthSplitProps = $props();

    const uid = $props.id();
    const hasMedia = $derived(!!media || !!image);
</script>

{#snippet fieldError(name: 'email' | 'password')}
    <Field.Error
        id="{uid}-{name}-error"
        errors={errors[name] ? [{ message: errors[name] }] : undefined}
    />
{/snippet}

<section
    bind:this={ref}
    data-tlxk="auth-split"
    {...restProps}
    class={cn(
        'grid gap-4 p-4 lg:min-h-[44rem] lg:grid-cols-2 lg:gap-8',
        className,
    )}
>
    <div class="grid place-items-center px-2 py-12 sm:px-8">
        <div class="w-full max-w-md">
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
    </div>

    {#if hasMedia || quote}
        <div
            class={cn(
                'relative isolate hidden flex-col justify-end overflow-clip rounded-[calc(var(--radius)*2.5)] p-10 lg:flex',
                hasMedia
                    ? 'bg-muted text-white'
                    : 'bg-primary text-primary-foreground',
            )}
        >
            {#if hasMedia}
                <div
                    class={cn(
                        'absolute inset-0 -z-10 [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover',
                        quote &&
                            'after:absolute after:inset-0 after:bg-linear-to-t after:from-black/75 after:via-black/25 after:to-transparent',
                    )}
                >
                    {#if media}
                        {@render media()}
                    {:else}
                        <Picture
                            sizes={(_, ratio) =>
                                `(min-width: 64rem) max(49vw, ${ratio * 44}rem), 1px`}
                            src={image}
                            alt={imageAlt}
                        />
                    {/if}
                </div>
            {:else}
                <div
                    aria-hidden="true"
                    class="absolute inset-0 -z-10 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] bg-size-[3rem_3rem] bg-center opacity-10 mask-[radial-gradient(ellipse_at_top_right,black,transparent_70%)]"
                ></div>
            {/if}
            {#if quote}
                <figure class="max-w-md">
                    <blockquote
                        class="font-heading text-2xl/snug font-medium text-pretty"
                    >
                        <p>{quote.text}</p>
                    </blockquote>
                    <figcaption class="mt-6 opacity-90">
                        <span class="font-medium opacity-100">
                            {quote.name}
                        </span>{#if quote.role}, {quote.role}{/if}
                    </figcaption>
                </figure>
            {/if}
        </div>
    {/if}
</section>
