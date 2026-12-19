<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterLink = { label: string; href: string };
    export type FooterColumn = { title: string; links: FooterLink[] };
    export type FooterContact = { phone?: string; email?: string };

    export type FooterNewsletterProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        brand?: Snippet;
        media?: Snippet;
        title?: string;
        description?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        error?: string;
        processing?: boolean;
        name?: string;
        label?: string;
        placeholder?: string;
        submitLabel?: string;
        note?: string;
        tagline?: string;
        columns?: FooterColumn[];
        contactTitle?: string;
        contact?: FooterContact | null;
        legal?: FooterLink[];
        copyright?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import * as Field from '@/components/ui/field';
    import * as InputGroup from '@/components/ui/input-group';
    import { Label } from '@/components/ui/label';

    const defaultColumns: FooterColumn[] = [
        {
            title: 'Shop',
            links: [
                { label: 'New arrivals', href: '#' },
                { label: 'Best sellers', href: '#' },
                { label: 'Gift cards', href: '#' },
            ],
        },
        {
            title: 'Help',
            links: [
                { label: 'Shipping', href: '#' },
                { label: 'Returns', href: '#' },
                { label: 'Track an order', href: '#' },
            ],
        },
        {
            title: 'About',
            links: [
                { label: 'Our story', href: '#' },
                { label: 'Stores', href: '#' },
                { label: 'Careers', href: '#' },
            ],
        },
    ];

    let {
        ref = $bindable(null),
        brand,
        media,
        title = 'Get 10% off your first order',
        description = 'One email a month with new arrivals and the odd recipe. Unsubscribe whenever you like.',
        action = '#',
        method = 'post',
        onsubmit,
        error,
        processing = false,
        name = 'email',
        label = 'Email address',
        placeholder = 'you@example.com',
        submitLabel = 'Subscribe',
        note = 'We never share your address.',
        tagline = 'Kitchen things made to last, from small workshops in Europe.',
        columns = defaultColumns,
        contactTitle = 'Contact',
        contact = { phone: '+1 555 0100', email: 'hello@example.com' },
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Pantry & Co`,
        class: className,
        ...restProps
    }: FooterNewsletterProps = $props();

    const uid = $props.id();
</script>

<footer
    bind:this={ref}
    data-tlxk="footer-newsletter"
    {...restProps}
    class={cn('pt-12', className)}
>
    <div class="relative z-1 mx-auto max-w-5xl px-4 sm:px-6">
        <div
            class="grid items-center gap-8 overflow-clip rounded-3xl bg-primary p-8 text-primary-foreground shadow-xl sm:p-10 md:grid-cols-[2fr_3fr]"
        >
            <div aria-hidden="true" class="hidden md:block">
                {#if media}
                    {@render media()}
                {:else}
                    <svg viewBox="0 0 200 140" class="w-full max-w-60">
                        <rect
                            x="20"
                            y="30"
                            width="160"
                            height="100"
                            rx="14"
                            fill="currentColor"
                            opacity="0.18"
                        />
                        <path
                            d="M20 44 100 96 180 44"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="6"
                            stroke-linejoin="round"
                            opacity="0.6"
                        />
                        <circle cx="160" cy="30" r="18" fill="currentColor" />
                        <path
                            d="m152 30 6 6 10-12"
                            fill="none"
                            stroke="var(--primary)"
                            stroke-width="5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        />
                    </svg>
                {/if}
            </div>
            <div>
                <p
                    class="font-heading text-2xl font-semibold tracking-tight text-balance"
                >
                    {title}
                </p>
                {#if description}
                    <p
                        class="mt-2 text-sm text-pretty text-primary-foreground/80"
                    >
                        {description}
                    </p>
                {/if}
                <form {action} {method} {onsubmit} class="mt-6 max-w-md">
                    <Label for="{uid}-email" class="sr-only">{label}</Label>
                    <InputGroup.Root
                        class="h-11 rounded-full border-primary-foreground/25 bg-primary-foreground/15 has-[[data-slot=input-group-control]:focus-visible]:border-primary-foreground/70 has-[[data-slot=input-group-control]:focus-visible]:ring-primary-foreground/30 dark:bg-primary-foreground/15"
                    >
                        <InputGroup.Input
                            id="{uid}-email"
                            type="email"
                            {name}
                            required
                            autocomplete="email"
                            {placeholder}
                            aria-invalid={error ? 'true' : undefined}
                            aria-describedby={error
                                ? `${uid}-error`
                                : undefined}
                            class="h-full px-4 text-sm text-primary-foreground placeholder:text-primary-foreground/60 md:text-sm"
                        />
                        <InputGroup.Addon align="inline-end">
                            <InputGroup.Button
                                type="submit"
                                size="sm"
                                disabled={processing}
                                class="h-9 rounded-full bg-primary-foreground px-4 font-medium text-primary hover:bg-primary-foreground/90 hover:text-primary focus-visible:ring-primary-foreground/50"
                            >
                                {submitLabel}
                            </InputGroup.Button>
                        </InputGroup.Addon>
                    </InputGroup.Root>
                </form>
                <Field.Error
                    id="{uid}-error"
                    errors={error ? [{ message: error }] : undefined}
                    class="mt-3 font-medium text-primary-foreground"
                />
                {#if note}
                    <p class="mt-3 text-xs text-primary-foreground/70">
                        {note}
                    </p>
                {/if}
            </div>
        </div>
    </div>

    <div class="-mt-24 border-t bg-card pt-36 text-card-foreground">
        <div class="mx-auto max-w-5xl px-4 pb-10 sm:px-6">
            <div
                class="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-[1.5fr_repeat(4,1fr)]"
            >
                <div class="col-span-full max-w-xs lg:col-span-1">
                    <a href="/" class="text-lg font-semibold">
                        {#if brand}
                            {@render brand()}
                        {:else}
                            Pantry & Co
                        {/if}
                    </a>
                    {#if tagline}
                        <p
                            class="mt-3 text-sm text-pretty text-muted-foreground"
                        >
                            {tagline}
                        </p>
                    {/if}
                </div>

                {#each columns as column (column.title)}
                    <nav aria-label={column.title}>
                        <p class="text-sm font-medium">{column.title}</p>
                        <ul class="mt-4 flex flex-col gap-2.5 text-sm">
                            {#each column.links as link (link.href + link.label)}
                                <li>
                                    <a
                                        href={link.href}
                                        class="text-muted-foreground transition-colors hover:text-foreground"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    </nav>
                {/each}

                {#if contact}
                    <div>
                        <p class="text-sm font-medium">{contactTitle}</p>
                        <address
                            class="mt-4 flex flex-col gap-2.5 text-sm not-italic"
                        >
                            {#if contact.phone}
                                <a
                                    href="tel:{contact.phone.replace(
                                        /[^\d+]/g,
                                        '',
                                    )}"
                                    class="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {contact.phone}
                                </a>
                            {/if}
                            {#if contact.email}
                                <a
                                    href="mailto:{contact.email}"
                                    class="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {contact.email}
                                </a>
                            {/if}
                        </address>
                    </div>
                {/if}
            </div>

            <div
                class="mt-12 flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
            >
                <p>{copyright}</p>
                {#if legal.length}
                    <nav aria-label="Legal">
                        <ul class="flex flex-wrap gap-x-6 gap-y-2">
                            {#each legal as link (link.href + link.label)}
                                <li>
                                    <a
                                        href={link.href}
                                        class="transition-colors hover:text-foreground"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    </nav>
                {/if}
            </div>
        </div>
    </div>
</footer>
