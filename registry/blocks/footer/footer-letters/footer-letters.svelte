<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterLink = { label: string; href: string };

    export type FooterColumn = { title: string; links: FooterLink[] };

    export type FooterLettersImage = { src: PictureSource };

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
    import { Picture } from '@/components/picture';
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
        tagline = 'Nine cabins by the fjord, open all year.',
        columns = defaultColumns,
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Legal notice', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
        wordmark = 'Northlight',
        images = [],
        media,
        class: className,
        ...restProps
    }: FooterLettersProps = $props();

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
    data-tlxk="footer-letters"
    {...restProps}
    class={cn('overflow-clip border-t', className)}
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
                                            'bg-primary',
                                    )}
                                >
                                    {#if media}
                                        {@render media(i)}
                                    {:else if images.length}
                                        <Picture
                                            sizes="12rem"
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
