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
    import { getRelativePointer } from '@/lib/get-relative-pointer.js';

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
        fill = 'halftone',
        accent = false,
        cut = false,
        class: className,
        ...restProps
    }: FooterWordmarkProps = $props();

    const mark =
        'view-progress pointer-events-none not-supports-[text-fit:grow]:-mb-[0.12em] group-data-[cut=true]/footer:mb-0! group-data-[cut=true]/footer:pt-[0.15em] group-data-[cut=true]/footer:leading-[0.58] bg-[radial-gradient(circle,var(--dot,var(--foreground))_calc(18%+var(--view-progress)*46%),transparent_calc(19%+var(--view-progress)*46%))] bg-size-[round(0.055em,1px)_round(0.055em,1px)] bg-clip-text text-center font-heading text-[length:min(calc(100cqi/(var(--chars)*var(--fit,var(--kit-fit,0.47)))),22rem)] leading-[0.8] font-bold tracking-tighter whitespace-nowrap text-transparent select-none [text-fit:grow] supports-[text-fit:grow]:[--fit:0.72] [--view-progress-range:cover_0%_contain_0%] [grid-area:1/1]';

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
                            'opacity-0 transition-opacity duration-300 [--dot:var(--primary)] [mask-image:radial-gradient(circle_9rem_at_var(--accent-x,50%)_var(--accent-y,50%),#000_35%,transparent)] group-data-pointer/mark:opacity-100 group-data-[fill=gradient]/footer:hidden motion-reduce:transition-none',
                        )}
                    >
                        {wordmark}
                    </p>
                {/if}
            </div>
        {/if}
    </div>
</footer>
