<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterLink = { label: string; href: string };

    export type FooterColumn = { title: string; links: FooterLink[] };

    export type FooterWordmarkFill = 'halftone' | 'gradient';

    export type FooterWordmarkProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        brand?: Snippet;
        tagline?: string;
        columns?: FooterColumn[];
        legal?: FooterLink[];
        copyright?: string;
        wordmark?: string;
        fill?: FooterWordmarkFill;
        accent?: boolean;
        cut?: boolean;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const linkStyles =
        'rounded-sm bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat wrap-anywhere transition-[background-size,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:bg-size-[100%_1px] hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none';
    import { getRelativePointer } from '@/lib/get-relative-pointer.js';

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
        tagline = 'Nine cabins by the fjord, open all year.',
        columns = defaultColumns,
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
        wordmark = 'Northlight',
        fill = 'halftone',
        accent = false,
        cut = false,
        class: className,
        ...restProps
    }: FooterWordmarkProps = $props();

    const mark =
        'view-progress pointer-events-none group-data-[descends=true]/footer:pb-[0.24em] not-supports-[text-fit:grow]:-mb-[0.12em] group-data-[cut=true]/footer:mb-0! group-data-[cut=true]/footer:pt-[0.15em] group-data-[cut=true]/footer:leading-[0.58] bg-[radial-gradient(circle,var(--dot,var(--foreground))_calc(18%+var(--view-progress)*46%),transparent_calc(19%+var(--view-progress)*46%))] bg-size-[round(0.055em,1px)_round(0.055em,1px)] bg-clip-text text-center font-heading text-[length:min(calc(100cqi/(var(--chars)*var(--fit,var(--kit-fit,0.47)))),22rem)] leading-[0.8] font-bold tracking-tighter whitespace-nowrap text-transparent select-none [text-fit:grow] supports-[text-fit:grow]:[--fit:0.72] [--view-progress-range:cover_0%_contain_0%] col-start-1 row-start-1';

    function followPointer(node: HTMLElement) {
        if (!accent) {
            return;
        }

        const move = (event: PointerEvent) => {
            const { x, y } = getRelativePointer(event, node);

            node.style.setProperty('--accent-x', `${x}px`);
            node.style.setProperty('--accent-y', `${y}px`);
            node.dataset.pointer = '';
        };

        const leave = () => {
            delete node.dataset.pointer;
        };

        node.addEventListener('pointermove', move);
        node.addEventListener('pointerleave', leave);

        return () => {
            node.removeEventListener('pointermove', move);
            node.removeEventListener('pointerleave', leave);
        };
    }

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
    data-tlxk="footer-wordmark"
    data-fill={fill}
    data-cut={cut}
    data-descends={!cut && /[gjpqy]/.test(wordmark)}
    {...restProps}
    class={cn('group/footer overflow-clip border-t', className)}
>
    <div class="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20">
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
                        {wordmark || 'YourProject'}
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

        {#if wordmark}
            <div
                {@attach followPointer}
                data-tlxk="footer-wordmark-mark"
                style="--chars: {Math.max(wordmark.length, 4)}"
                class="group/mark @container mt-6 grid"
            >
                <p
                    aria-hidden="true"
                    class={cn(
                        mark,
                        'group-data-[fill=gradient]/footer:bg-[linear-gradient(90deg,transparent_calc(var(--view-progress)*125%-25%),color-mix(in_oklab,var(--foreground)_12%,var(--background))_calc(var(--view-progress)*125%)),linear-gradient(90deg,var(--primary),oklch(0.66_0.21_350),oklch(0.78_0.16_65))] group-data-[fill=gradient]/footer:bg-size-[100%_100%] group-data-[fill=gradient]/footer:[--view-progress-range:entry_-300%_entry_100%] group-data-[fill=gradient]/footer:bg-no-repeat',
                    )}
                >
                    {wordmark}
                </p>
                {#if accent}
                    <p
                        aria-hidden="true"
                        data-tlxk="footer-wordmark-accent"
                        class={cn(
                            mark,
                            'opacity-0 transition-opacity duration-300 [--dot:var(--primary)] mask-[radial-gradient(circle_9rem_at_var(--accent-x,50%)_var(--accent-y,50%),#000_35%,transparent)] group-data-pointer/mark:opacity-100 group-data-[fill=gradient]/footer:hidden motion-reduce:transition-none',
                        )}
                    >
                        {wordmark}
                    </p>
                {/if}
            </div>
        {/if}
    </div>
</footer>
