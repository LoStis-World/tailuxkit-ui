<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterTabLink = { label: string; href: string };

    export type FooterTabColumn = { title: string; links: FooterTabLink[] };

    export type FooterTabProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        brand?: string;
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
        brand = 'YourProject',
        tagline = 'Websites for people who make things, planned, built and looked after in one place.',
        top = { label: 'Back to top', href: '#top' },
        columns = [
            {
                title: 'Studio',
                links: [
                    { label: 'Work', href: '#' },
                    { label: 'Services', href: '#' },
                    { label: 'About', href: '#' },
                ],
            },
            {
                title: 'Read',
                links: [
                    { label: 'Journal', href: '#' },
                    { label: 'Case studies', href: '#' },
                    { label: 'Newsletter', href: '#' },
                ],
            },
            {
                title: 'Contact',
                links: [
                    {
                        label: 'hello@example.com',
                        href: 'mailto:hello@example.com',
                    },
                    { label: 'Book a call', href: '#' },
                ],
            },
        ],
        legal = [
            { label: 'Imprint', href: '#' },
            { label: 'Privacy', href: '#' },
        ],
        copyright = '© 2026 YourProject',
        legalLabel = 'Legal',
        class: className,
        ...restProps
    }: FooterTabProps = $props();

    const link =
        'rounded-sm underline-offset-4 outline-none hover:text-white hover:underline focus-visible:ring-[3px] focus-visible:ring-white/40';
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
                <p class="font-heading text-2xl font-semibold text-white">
                    {brand}
                </p>
                {#if tagline}
                    <p class="mt-3 max-w-xs text-pretty">{tagline}</p>
                {/if}
            </div>
            <div class="grid grid-cols-2 gap-8 sm:grid-cols-3">
                {#each columns as column (column.title)}
                    <nav aria-label={column.title}>
                        <p class="text-sm font-medium text-white">
                            {column.title}
                        </p>
                        <ul role="list" class="mt-4 space-y-2.5 text-sm">
                            {#each column.links as item (item.href + item.label)}
                                <li>
                                    <a
                                        href={item.href}
                                        class={cn(
                                            link,
                                            '[overflow-wrap:anywhere]',
                                        )}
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
            class="absolute top-0 right-[calc(0.5rem+var(--tab-end))] flex h-(--tab-h) w-(--tab-w) items-center justify-center gap-2 rounded-full text-sm font-medium outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {top.label}
            <span aria-hidden="true">↑</span>
        </a>
    {/if}
</footer>
