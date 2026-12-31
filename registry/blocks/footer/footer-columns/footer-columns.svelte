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

    const linkStyles =
        'rounded-sm bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat wrap-anywhere transition-[background-size,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:bg-size-[100%_1px] hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none';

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
            title: 'Contact',
            links: [
                {
                    label: 'hello@example.com',
                    href: 'mailto:hello@example.com',
                },
                {
                    label: '+1 555 0100',
                    href: 'tel:+15550100',
                },
                { label: 'Instagram', href: '#' },
            ],
        },
    ];

    let {
        ref = $bindable(null),
        name = 'Northlight',
        brand,
        tagline = 'Nine cabins by the fjord, open all year.',
        columns = defaultColumns,
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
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
    <div class="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6 sm:pt-20">
        <div
            style:--columns={Math.max(columns.length, 1)}
            class="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-[2.2fr_repeat(var(--columns),1fr)]"
        >
            <div class="col-span-full max-w-sm lg:col-span-1">
                <a
                    href="/"
                    class="rounded-sm font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {#if brand}
                        {@render brand()}
                    {:else}
                        {name}
                    {/if}
                </a>
                {#if tagline}
                    <p
                        class="mt-5 font-heading text-2xl font-medium tracking-tight text-balance sm:text-3xl"
                    >
                        {tagline}
                    </p>
                {/if}
            </div>

            {#each columns as column (column.title)}
                <nav
                    aria-label={column.title}
                    class="max-sm:last:even:col-span-full"
                >
                    <p class="text-sm text-muted-foreground">{column.title}</p>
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
        </div>

        <div
            class="mt-16 flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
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
</footer>
