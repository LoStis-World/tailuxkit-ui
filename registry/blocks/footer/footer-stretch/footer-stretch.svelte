<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterLink = { label: string; href: string };

    export type FooterColumn = { title: string; links: FooterLink[] };

    export type FooterStretchShape = 'wave' | 'stairs' | 'mixed';

    export type FooterStretchProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        brand?: Snippet;
        tagline?: string;
        columns?: FooterColumn[];
        legal?: FooterLink[];
        copyright?: string;
        wordmark?: string;
        shape?: FooterStretchShape;
        stretch?: number;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const defaultColumns: FooterColumn[] = [
        {
            title: 'Studio',
            links: [
                { label: 'Work', href: '#' },
                { label: 'About', href: '#' },
                { label: 'Journal', href: '#' },
            ],
        },
        {
            title: 'Services',
            links: [
                { label: 'Brand identity', href: '#' },
                { label: 'Packaging', href: '#' },
                { label: 'Websites', href: '#' },
            ],
        },
        {
            title: 'Contact',
            links: [
                {
                    label: 'hello@example.com',
                    href: 'mailto:hello@example.com',
                },
                { label: 'Instagram', href: '#' },
                { label: 'LinkedIn', href: '#' },
            ],
        },
    ];

    let {
        ref = $bindable(null),
        brand,
        tagline = 'A small design studio for companies that make physical things.',
        columns = defaultColumns,
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northfold`,
        wordmark = 'Northfold',
        shape = 'wave',
        stretch = 2,
        class: className,
        ...restProps
    }: FooterStretchProps = $props();

    const letters = $derived([...wordmark]);

    function scrollFallback(node: HTMLElement) {
        if (CSS.supports('animation-timeline', 'view()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/view-progress.js').then(({ viewProgress }) => {
            if (!cancelled) {
                stop = viewProgress(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    }
</script>

<footer
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="footer-stretch"
    data-shape={shape}
    {...restProps}
    class={cn('group/footer overflow-clip border-t', className)}
>
    <div class="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
        <div
            style:--columns={Math.max(columns.length, 1)}
            class="grid gap-10 lg:grid-cols-[1.5fr_repeat(var(--columns),1fr)]"
        >
            <div class="max-w-xs">
                <a href="/" class="text-lg font-semibold">
                    {#if brand}
                        {@render brand()}
                    {:else}
                        {wordmark || 'YourProject'}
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

        {#if wordmark}
            <div
                aria-hidden="true"
                data-tlxk="footer-stretch-mark"
                style:--count={letters.length}
                style:--stretch={stretch}
                class="pointer-events-none @container mt-10 pb-6"
            >
                <p
                    class="view-progress flex h-[calc(0.72em*(1+var(--stretch)))] justify-between font-heading text-[length:min(calc(100cqi/(max(var(--count),4)*var(--fit,calc(var(--kit-fit,0.47)*1.42)))),16rem)] leading-[0.72] font-bold text-(--wordmark,var(--foreground)) uppercase select-none [--view-progress-range:entry_0%_entry_100%]"
                >
                    {#each letters as letter, i (i)}
                        <span
                            style:--i={i}
                            class="block h-fit origin-top [scale:1_calc(1+var(--reach)*var(--stretch)*var(--view-progress))] whitespace-pre [text-box:trim-both_cap_alphabetic] group-data-[shape=mixed]/footer:[--reach:mod(var(--i)*0.618+0.4,1)] group-data-[shape=stairs]/footer:[--reach:calc(var(--i)/max(var(--count)-1,1))] group-data-[shape=wave]/footer:[--reach:calc(0.5-0.5*cos(var(--i)/max(var(--count)-1,1)*360deg))]"
                        >
                            {letter}
                        </span>
                    {/each}
                </p>
            </div>
        {/if}
    </div>
</footer>
