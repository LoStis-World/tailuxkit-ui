<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterStatementLink = { label: string; href: string };

    export type FooterStatementProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        statement?: string;
        email?: string;
        brand?: string;
        logo?: Snippet;
        links?: FooterStatementLink[];
        legal?: FooterStatementLink[];
        copyright?: string;
        navLabel?: string;
        legalLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const linkStyles =
        'rounded-sm bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat wrap-anywhere transition-[background-size,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:bg-size-[100%_1px] hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none';

    let {
        ref = $bindable(null),
        statement = 'Nine cabins by the fjord, a sauna on the pier and nobody in a hurry. Write to us at',
        email = 'hello@example.com',
        brand = 'Northlight',
        logo,
        links = [
            { label: 'Cabins', href: '#' },
            { label: 'Sauna', href: '#' },
            { label: 'Getting here', href: '#' },
            { label: 'Gift cards', href: '#' },
        ],
        legal = [
            { label: 'Legal notice', href: '#' },
            { label: 'Privacy', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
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
            class="max-w-4xl font-heading text-3xl/tight font-medium tracking-tight text-balance sm:text-5xl/tight"
        >
            {statement}
            <a
                href="mailto:{email}"
                class="rounded-[0.12em] bg-linear-to-r from-primary to-primary box-decoration-clone bg-size-[100%_0.06em] bg-position-[0_100%] bg-no-repeat text-[var(--primary-text,var(--primary))] wrap-anywhere transition-[background-size,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:bg-size-[100%_100%] hover:text-primary-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none"
            >
                {email}
            </a>.
        </p>
        <div
            class="mt-16 flex flex-col gap-6 border-t pt-6 sm:mt-24 md:flex-row md:items-center md:justify-between"
        >
            <p class="font-semibold">
                {#if logo}
                    {@render logo()}
                {:else}
                    {brand}
                {/if}
            </p>
            <nav aria-label={navLabel}>
                <ul role="list" class="flex flex-wrap gap-x-6 gap-y-2">
                    {#each links as link (link.href + link.label)}
                        <li>
                            <a href={link.href} class={linkStyles}>
                                {link.label}
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>
            <div
                class="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
            >
                <p>{copyright}</p>
                <nav aria-label={legalLabel}>
                    <ul role="list" class="flex gap-4">
                        {#each legal as link (link.href + link.label)}
                            <li>
                                <a href={link.href} class={linkStyles}>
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
