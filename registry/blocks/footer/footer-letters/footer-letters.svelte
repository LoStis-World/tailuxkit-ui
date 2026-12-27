<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterLink = { label: string; href: string };

    export type FooterColumn = { title: string; links: FooterLink[] };

    export type FooterLettersImage = { src: string };

    export type FooterLettersProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        brand?: Snippet;
        tagline?: string;
        columns?: FooterColumn[];
        legal?: FooterLink[];
        copyright?: string;
        wordmark?: string;
        images?: FooterLettersImage[];
        media?: Snippet<[index: number]>;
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
        images = [],
        media,
        class: className,
        ...restProps
    }: FooterLettersProps = $props();

    const letters = $derived([...wordmark]);

    const tones = [
        'bg-linear-to-br from-[oklch(0.75_0.14_60)] to-[oklch(0.55_0.18_20)]',
        'bg-linear-to-br from-[oklch(0.72_0.1_230)] to-[oklch(0.42_0.12_265)]',
        'bg-linear-to-br from-[oklch(0.82_0.13_95)] to-[oklch(0.6_0.13_150)]',
        'bg-linear-to-br from-[oklch(0.74_0.12_340)] to-[oklch(0.45_0.15_300)]',
    ];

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
    data-tlxk="footer-letters"
    {...restProps}
    class={cn('overflow-clip border-t', className)}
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
                data-tlxk="footer-letters-mark"
                style:--count={letters.length}
                class="@container mt-10 pb-6"
            >
                <p
                    class="view-progress flex justify-between font-heading text-[length:min(calc(100cqi/(max(var(--count),4)*var(--fit,calc(var(--kit-fit,0.47)*1.42)))),16rem)] leading-[0.72] font-bold text-(--wordmark,var(--foreground)) uppercase select-none [--view-progress-range:entry_40%_entry_100%]"
                >
                    {#each letters as letter, i (i)}
                        <span
                            style:--i={i}
                            class="group/letter relative grid min-w-[0.42em] justify-items-center overflow-clip whitespace-pre motion-safe:pointer-coarse:[--show:clamp(0,(0.95-var(--view-progress))*1000,1)]"
                        >
                            <span
                                class="block h-fit transition-[translate] delay-250 duration-700 ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] [text-box:trim-both_cap_alphabetic] group-hover/letter:-translate-y-[105%] group-hover/letter:delay-0 group-hover/letter:duration-350 motion-reduce:transition-none motion-safe:pointer-coarse:translate-y-[calc(var(--show)*-105%)] motion-safe:pointer-coarse:delay-[calc(150ms+var(--i)*70ms)]"
                            >
                                {letter}
                            </span>
                            {#if letter.trim()}
                                <span
                                    data-tlxk="footer-letters-photo"
                                    class={cn(
                                        'absolute inset-x-[0.03em] inset-y-0 translate-y-[105%] overflow-clip rounded-[0.05em] transition-[translate] delay-250 duration-700 ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] group-hover/letter:translate-y-0 group-hover/letter:delay-0 group-hover/letter:duration-350 motion-reduce:transition-none motion-safe:pointer-coarse:translate-y-[calc((1-var(--show))*105%)] motion-safe:pointer-coarse:delay-[calc(150ms+var(--i)*70ms)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents',
                                        !media &&
                                            !images.length &&
                                            tones[i % tones.length],
                                    )}
                                >
                                    {#if media}
                                        {@render media(i)}
                                    {:else if images.length}
                                        <img
                                            src={images[i % images.length].src}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                        />
                                    {/if}
                                </span>
                            {/if}
                        </span>
                    {/each}
                </p>
            </div>
        {/if}
    </div>
</footer>
