<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterStatementLink = { label: string; href: string };

    export type FooterStatementProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        statement?: string;
        email?: string;
        brand?: string;
        links?: FooterStatementLink[];
        legal?: FooterStatementLink[];
        copyright?: string;
        navLabel?: string;
        legalLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        statement = 'We plan, build and look after websites for people who make things. Say hello at',
        email = 'hello@example.com',
        brand = 'YourProject',
        links = [
            { label: 'Work', href: '#' },
            { label: 'Services', href: '#' },
            { label: 'Studio', href: '#' },
            { label: 'Journal', href: '#' },
        ],
        legal = [
            { label: 'Imprint', href: '#' },
            { label: 'Privacy', href: '#' },
        ],
        copyright = '© 2026 YourProject',
        navLabel = 'Footer',
        legalLabel = 'Legal',
        class: className,
        ...restProps
    }: FooterStatementProps = $props();
</script>

<footer
    bind:this={ref}
    data-tlxk="footer-statement"
    {...restProps}
    class={cn('border-t', className)}
>
    <div class="mx-auto max-w-6xl px-4 pt-20 pb-8 sm:px-6 sm:pt-28">
        <p
            class="max-w-4xl font-heading text-3xl font-medium tracking-tight text-balance sm:text-5xl"
        >
            {statement}
            <a
                href="mailto:{email}"
                class="rounded-sm text-[var(--primary-text,var(--primary))] underline decoration-2 underline-offset-[0.15em] [overflow-wrap:anywhere] outline-none hover:decoration-[0.08em] focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {email}
            </a>.
        </p>
        <div
            class="mt-16 flex flex-col gap-6 border-t pt-6 text-sm sm:mt-24 md:flex-row md:items-center md:justify-between"
        >
            <p class="font-semibold">{brand}</p>
            <nav aria-label={navLabel}>
                <ul role="list" class="flex flex-wrap gap-x-6 gap-y-2">
                    {#each links as link (link.href + link.label)}
                        <li>
                            <a
                                href={link.href}
                                class="rounded-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                {link.label}
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>
            <div
                class="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground"
            >
                <p>{copyright}</p>
                <nav aria-label={legalLabel}>
                    <ul role="list" class="flex gap-4">
                        {#each legal as link (link.href + link.label)}
                            <li>
                                <a
                                    href={link.href}
                                    class="rounded-sm underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                >
                                    {link.label}
                                </a>
                            </li>
                        {/each}
                    </ul>
                </nav>
            </div>
        </div>
    </div>
</footer>
