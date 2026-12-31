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

    const linkStyles =
        'rounded-sm bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat wrap-anywhere transition-[background-size,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:bg-size-[100%_1px] hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none';
    import * as Field from '@/components/ui/field';
    import * as InputGroup from '@/components/ui/input-group';
    import { Label } from '@/components/ui/label';

    const defaultColumns: FooterColumn[] = [
        {
            title: 'Stay',
            links: [
                { label: 'Cabins', href: '#' },
                { label: 'Sauna', href: '#' },
                { label: 'Winter rates', href: '#' },
            ],
        },
        {
            title: 'Visit',
            links: [
                { label: 'Getting here', href: '#' },
                { label: 'Walks nearby', href: '#' },
                { label: 'Gift cards', href: '#' },
            ],
        },
        {
            title: 'About',
            links: [
                { label: 'Our story', href: '#' },
                { label: 'Jobs', href: '#' },
                { label: 'Press', href: '#' },
            ],
        },
    ];

    let {
        ref = $bindable(null),
        brand,
        media,
        title = 'One letter per season',
        description = 'What the fjord is up to, and the free dates before anyone else sees them. Four emails a year.',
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
        tagline = 'Nine cabins by the fjord, open all year.',
        columns = defaultColumns,
        contactTitle = 'Contact',
        contact = { phone: '+1 555 0100', email: 'hello@example.com' },
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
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
    <div class="relative z-1 mx-auto max-w-6xl px-4 sm:px-6">
        <div
            class="grid overflow-clip rounded-[calc(var(--radius)*2.5)] bg-primary text-primary-foreground shadow-xl has-data-[slot=media]:md:grid-cols-[2fr_3fr]"
        >
            {#if media}
                <div
                    data-slot="media"
                    class="relative max-md:aspect-video [&_img]:absolute [&_img]:inset-0 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {@render media()}
                </div>
            {/if}
            <div class="px-6 py-12 sm:p-14 lg:p-16">
                <p
                    class="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
                >
                    {title}
                </p>
                {#if description}
                    <p
                        class="mt-4 max-w-md text-pretty text-primary-foreground/90"
                    >
                        {description}
                    </p>
                {/if}
                <form {action} {method} {onsubmit} class="mt-8 max-w-md">
                    <Label for="{uid}-email" class="sr-only">{label}</Label>
                    <InputGroup.Root
                        class="rounded-full border-primary-foreground/40 bg-primary-foreground/15 has-[[data-slot=input-group-control]:focus-visible]:border-primary-foreground/70 has-[[data-slot=input-group-control]:focus-visible]:ring-primary-foreground/30 dark:bg-primary-foreground/15"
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
                            class="text-primary-foreground placeholder:text-primary-foreground/85"
                        />
                        <InputGroup.Addon align="inline-end">
                            <InputGroup.Button
                                type="submit"
                                disabled={processing}
                                class="rounded-full bg-primary-foreground px-3 text-primary hover:bg-primary-foreground/90 hover:text-primary focus-visible:ring-primary-foreground/50"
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
                    <p class="mt-3 text-sm text-primary-foreground/90">
                        {note}
                    </p>
                {/if}
            </div>
        </div>
    </div>

    <div class="-mt-24 border-t bg-card pt-36 text-card-foreground">
        <div class="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
            <div
                class="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.5fr_repeat(4,1fr)]"
            >
                <div class="col-span-full max-w-xs lg:col-span-1">
                    <a
                        href="/"
                        class="rounded-sm font-heading text-xl font-semibold tracking-tight outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {#if brand}
                            {@render brand()}
                        {:else}
                            Northlight
                        {/if}
                    </a>
                    {#if tagline}
                        <p class="mt-3 text-pretty text-muted-foreground">
                            {tagline}
                        </p>
                    {/if}
                </div>

                {#each columns as column (column.title)}
                    <nav
                        aria-label={column.title}
                        class="max-sm:last:even:col-span-full"
                    >
                        <p class="text-sm text-muted-foreground">
                            {column.title}
                        </p>
                        <ul
                            role="list"
                            class="mt-4 flex flex-col items-start gap-2.5"
                        >
                            {#each column.links as link (link.href + link.label)}
                                <li>
                                    <a href={link.href} class={linkStyles}>
                                        {link.label}
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    </nav>
                {/each}

                {#if contact}
                    <div>
                        <p class="text-sm text-muted-foreground">
                            {contactTitle}
                        </p>
                        <address
                            class="mt-4 flex flex-col items-start gap-2.5 not-italic"
                        >
                            {#if contact.phone}
                                <a
                                    href="tel:{contact.phone.replace(
                                        /[^\d+]/g,
                                        '',
                                    )}"
                                    class={linkStyles}
                                >
                                    {contact.phone}
                                </a>
                            {/if}
                            {#if contact.email}
                                <a
                                    href="mailto:{contact.email}"
                                    class={linkStyles}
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
                        <ul role="list" class="flex flex-wrap gap-x-6 gap-y-2">
                            {#each legal as link (link.href + link.label)}
                                <li>
                                    <a href={link.href} class={linkStyles}>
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
