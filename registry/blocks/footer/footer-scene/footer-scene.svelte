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

    const defaultColumns: FooterColumn[] = [
        {
            title: 'Stay',
            links: [
                { label: 'Rooms', href: '#' },
                { label: 'Breakfast', href: '#' },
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
                { label: '+1 555 0100', href: 'tel:+15550100' },
                { label: 'Instagram', href: '#' },
            ],
        },
    ];

    let {
        ref = $bindable(null),
        brand,
        media,
        name = 'Saltwater House',
        tagline = 'Six rooms in a fisherman’s house, open all year.',
        columns = defaultColumns,
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Saltwater House`,
        class: className,
        ...restProps
    }: FooterSceneProps = $props();
</script>

<footer
    bind:this={ref}
    data-tlxk="footer-scene"
    {...restProps}
    class={cn(
        'relative isolate flex min-h-[36rem] items-end overflow-clip',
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

    <div class="mx-auto w-full max-w-7xl px-4 pt-48 pb-6 sm:px-6 sm:pb-8">
        <div
            class="rounded-[calc(var(--radius)*2)] border border-white/25 bg-background/75 p-6 text-foreground shadow-[0_24px_60px_-30px_oklch(0_0_0/0.6)] backdrop-blur-xl backdrop-saturate-150 sm:p-10"
        >
            <div class="grid gap-10 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
                <div class="max-w-xs">
                    <a href="/" class="text-lg font-semibold">
                        {#if brand}
                            {@render brand()}
                        {:else}
                            {name}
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
            </div>

            <div
                class="mt-10 flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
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
