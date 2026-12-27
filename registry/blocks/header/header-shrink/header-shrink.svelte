<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderShrinkLink = { label: string; href: string };

    export type HeaderShrinkPosition = 'sticky' | 'fixed';

    export type HeaderShrinkProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        links?: HeaderShrinkLink[];
        cta?: ActionLink | null;
        range?: string;
        position?: HeaderShrinkPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        links = [
            { label: 'Product', href: '#' },
            { label: 'Customers', href: '#' },
            { label: 'Pricing', href: '#' },
            { label: 'Journal', href: '#' },
        ],
        cta = { label: 'Get started', href: '#' },
        range = '240px',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderShrinkProps = $props();

    function scrollFallback(node: HTMLElement) {
        if (CSS.supports('animation-timeline', 'scroll()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/page-scroll.js').then(({ pageScroll }) => {
            if (!cancelled) {
                stop = pageScroll(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    }
</script>

<header
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="header-shrink"
    data-position={position}
    style:--page-scroll-range={range}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed',
        'page-scroll border-b border-[color-mix(in_oklab,var(--border)_calc(var(--page-scroll)*100%),transparent)] bg-[color-mix(in_oklab,var(--background)_calc(var(--page-scroll)*85%),transparent)] shadow-[0_10px_30px_-20px_oklch(0_0_0/calc(var(--page-scroll)*0.5))] backdrop-blur-[calc(var(--page-scroll)*12px)]',
        className,
    )}
>
    <div
        class="mx-auto flex h-[calc(6rem-var(--page-scroll)*2.25rem)] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
    >
        <a
            href="/"
            class="rounded-md font-heading text-[calc(1.75rem-var(--page-scroll)*0.625rem)] font-semibold tracking-tight outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        <nav
            aria-label="Primary"
            class="hidden items-center gap-7 text-sm font-medium md:flex"
        >
            {#each links as link (link.href + link.label)}
                <a
                    href={link.href}
                    class="rounded-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                    {link.label}
                </a>
            {/each}
        </nav>

        <div class="flex items-center gap-3">
            {@render actions?.()}
            {#if cta}
                <ActionButton
                    href={cta.href}
                    variant={cta.variant}
                    effect={cta.effect ?? 'none'}
                    class="max-md:hidden"
                >
                    {cta.label}
                </ActionButton>
            {/if}

            <details
                class="group/menu motion-safe:details-content:transition-[content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(150ms*var(--motion-tempo,1))] md:hidden"
            >
                <summary
                    class="grid size-10 list-none place-items-center rounded-md border [&::-webkit-details-marker]:hidden"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        class="size-5"
                    >
                        <path
                            d="M4 7h16M4 12h16M4 17h16"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                        />
                    </svg>
                    <span class="sr-only">Menu</span>
                </summary>
                <nav
                    aria-label="Primary"
                    class="absolute inset-x-0 top-full flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain gap-1 border-b bg-background px-4 pt-2 pb-4 text-sm font-medium shadow-lg sm:px-6 group-not-open/menu:-translate-y-1 group-not-open/menu:opacity-0 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-safe:group-open/menu:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:group-open/menu:starting:-translate-y-1 motion-safe:group-open/menu:starting:opacity-0"
                >
                    {#each links as link (link.href + link.label)}
                        <a
                            href={link.href}
                            class="rounded-md px-2 py-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                            {link.label}
                        </a>
                    {/each}
                    {#if cta}
                        <ActionButton
                            href={cta.href}
                            variant={cta.variant}
                            effect="none"
                            class="mt-2 w-full"
                        >
                            {cta.label}
                        </ActionButton>
                    {/if}
                </nav>
            </details>
        </div>
    </div>
</header>
