<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterTabLink = { label: string; href: string };

    export type FooterTabColumn = { title: string; links: FooterTabLink[] };

    export type FooterTabProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        brand?: string;
        logo?: Snippet;
        tagline?: string;
        top?: FooterTabLink | null;
        columns?: FooterTabColumn[];
        legal?: FooterTabLink[];
        copyright?: string;
        legalLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        brand = 'Northlight',
        logo,
        tagline = 'Nine cabins by the fjord, open all year.',
        top = { label: 'Back to top', href: '#top' },
        columns = [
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
        ],
        legal = [
            { label: 'Legal notice', href: '#' },
            { label: 'Privacy', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
        legalLabel = 'Legal',
        class: className,
        ...restProps
    }: FooterTabProps = $props();

    const link =
        'rounded-sm bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat wrap-anywhere transition-[background-size,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:bg-size-[100%_1px] hover:text-white focus-visible:ring-[3px] focus-visible:ring-white/60 motion-reduce:transition-none';
</script>

<footer
    bind:this={ref}
    data-tlxk="footer-tab"
    {...restProps}
    class={cn(
        'relative px-2 pb-2 [--tab-h:3.5rem] [--tab-r:1.25rem] [--tab-w:11rem] [--tab-end:calc(var(--radius)*4+var(--tab-r)+1rem)] [--tab-x:calc(100%-var(--tab-w)-var(--tab-end))]',
        className,
    )}
>
    <div
        data-tlxk="footer-tab-panel"
        class="section-tab rounded-[calc(var(--radius)*4)] bg-neutral-950 px-6 pt-24 pb-8 text-white/65 sm:px-12 sm:pt-28 dark:bg-neutral-900"
    >
        <div class="grid gap-12 lg:grid-cols-[1fr_2fr]">
            <div>
                <p
                    class="font-heading text-2xl font-semibold tracking-tight text-white"
                >
                    {#if logo}
                        {@render logo()}
                    {:else}
                        {brand}
                    {/if}
                </p>
                {#if tagline}
                    <p class="mt-3 max-w-xs text-pretty">{tagline}</p>
                {/if}
            </div>
            <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
                {#each columns as column (column.title)}
                    <nav
                        aria-label={column.title}
                        class="max-sm:last:odd:col-span-full"
                    >
                        <p class="text-sm">
                            {column.title}
                        </p>
                        <ul
                            role="list"
                            class="mt-4 flex flex-col items-start gap-2.5"
                        >
                            {#each column.links as item (item.href + item.label)}
                                <li>
                                    <a
                                        href={item.href}
                                        class={cn(link, 'text-white')}
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    </nav>
                {/each}
            </div>
        </div>
        <div
            class="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between"
        >
            <p>{copyright}</p>
            <nav aria-label={legalLabel}>
                <ul role="list" class="flex gap-5">
                    {#each legal as item (item.href + item.label)}
                        <li>
                            <a href={item.href} class={link}>{item.label}</a>
                        </li>
                    {/each}
                </ul>
            </nav>
        </div>
    </div>
    {#if top}
        <a
            data-tlxk="footer-tab-top"
            href={top.href}
            class="absolute top-0 right-[calc(0.5rem+var(--tab-end))] flex h-(--tab-h) w-(--tab-w) items-center justify-center group/top gap-2 rounded-full font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {top.label}
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
                class="size-4 transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/top:-translate-y-1 motion-reduce:transition-none"
            >
                <path d="M12 19V5m-6 6 6-6 6 6" />
            </svg>
        </a>
    {/if}
</footer>
