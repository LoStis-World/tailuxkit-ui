<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterLink = { label: string; href: string };

    export type FooterColumn = { title: string; links: FooterLink[] };

    export type FooterSceneProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        brand?: Snippet;
        media?: Snippet;
        name?: string;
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
        brand,
        media,
        name = 'Northlight',
        tagline = 'Nine cabins by the fjord, open all year.',
        columns = defaultColumns,
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
        class: className,
        ...restProps
    }: FooterSceneProps = $props();
</script>

<footer
    bind:this={ref}
    data-tlxk="footer-scene"
    {...restProps}
    class={cn(
        'relative isolate flex min-h-[44rem] items-end overflow-clip',
        className,
    )}
>
    <div
        class="absolute inset-0 -z-10 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
    >
        {#if media}
            {@render media()}
        {:else}
            <div aria-hidden="true" class="size-full bg-[oklch(0.3_0_0)]"></div>
        {/if}
    </div>

    <div class="mx-auto w-full max-w-7xl px-4 pt-64 pb-4 sm:px-6 sm:pb-6">
        <div
            class="rounded-[calc(var(--radius)*2.5)] border border-white/25 bg-background/85 p-6 text-foreground shadow-[0_24px_60px_-30px_oklch(0_0_0/0.6)] backdrop-blur-xl backdrop-saturate-150 sm:p-10"
        >
            <div
                style:--columns={Math.max(columns.length, 1)}
                class="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.5fr_repeat(var(--columns),1fr)]"
            >
                <div class="col-span-full max-w-xs lg:col-span-1">
                    <a
                        href="/"
                        class="rounded-sm font-heading text-xl font-semibold tracking-tight outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {#if brand}
                            {@render brand()}
                        {:else}
                            {name}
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
            </div>

            <div
                class="mt-10 flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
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
