<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterLink = { label: string; href: string };

    export type FooterColumn = { title: string; links: FooterLink[] };

    export type FooterColumnsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        tagline?: string;
        columns?: FooterColumn[];
        legal?: FooterLink[];
        copyright?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const defaultColumns: FooterColumn[] = [
        {
            title: 'Product',
            links: [
                { label: 'Features', href: '#' },
                { label: 'Pricing', href: '#' },
                { label: 'Changelog', href: '#' },
                { label: 'Integrations', href: '#' },
            ],
        },
        {
            title: 'Company',
            links: [
                { label: 'About', href: '#' },
                { label: 'Jobs', href: '#' },
                { label: 'Press', href: '#' },
            ],
        },
        {
            title: 'Help',
            links: [
                { label: 'Docs', href: '#' },
                { label: 'Contact', href: '#' },
                { label: 'Status', href: '#' },
            ],
        },
    ];

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        tagline = 'Project boards for small teams, so the work moves and the meetings get shorter.',
        columns = defaultColumns,
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} YourProject`,
        class: className,
        ...restProps
    }: FooterColumnsProps = $props();
</script>

<footer
    bind:this={ref}
    data-tlxk="footer-columns"
    {...restProps}
    class={cn('border-t', className)}
>
    <div class="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div class="grid gap-10 lg:grid-cols-[1.5fr_repeat(3,1fr)]">
            <div class="max-w-xs">
                <a href="/" class="text-lg font-semibold">
                    {#if brand}
                        {@render brand()}
                    {:else}
                        {name}
                    {/if}
                </a>
                {#if tagline}
                    <p class="mt-3 text-sm text-pretty text-muted-foreground">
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
</footer>
