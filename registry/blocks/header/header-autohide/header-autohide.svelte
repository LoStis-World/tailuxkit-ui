<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderAutohideLink = { label: string; href: string };

    export type HeaderAutohidePosition = 'sticky' | 'fixed';

    export type HeaderAutohideProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        links?: HeaderAutohideLink[];
        cta?: ActionLink | null;
        threshold?: number;
        menuLabel?: string;
        icon?: HamburgerIconMorph;
        position?: HeaderAutohidePosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { detailsMenu } from '@/lib/details-menu.js';
    import { HamburgerBars } from '@/components/hamburger-icon';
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
        threshold = 800,
        menuLabel = 'Menu',
        icon = 'spin',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderAutohideProps = $props();

    function autohide(node: HTMLElement) {
        if (CSS.supports('container-type', 'scroll-state')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('./header-autohide.svelte.js').then((fallback) => {
            if (!cancelled) {
                stop = fallback.autohide(node, threshold);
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
    {@attach autohide}
    data-tlxk="header-autohide"
    data-position={position}
    data-hidden="false"
    style:--autohide-threshold="{threshold}px"
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed',
        'border-b bg-background/85 backdrop-blur-md data-[hidden=true]:-translate-y-full data-[hidden=true]:has-focus-visible:translate-y-0 data-[hidden=true]:has-[details[open]]:translate-y-0 motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))]',
        className,
    )}
>
    <div
        class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
    >
        <a
            href="/"
            class="rounded-md font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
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
                {@attach detailsMenu}
                class="group/menu details-content:absolute details-content:inset-x-0 details-content:top-full details-content:border-b details-content:border-border details-content:bg-background open:details-content:shadow-lg details-content:grid details-content:grid-rows-[0fr] details-content:overflow-clip open:details-content:grid-rows-[1fr] motion-safe:details-content:transition-[grid-template-rows,box-shadow,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(380ms*var(--motion-tempo,1))] motion-safe:details-content:delay-[calc(60ms*var(--motion-tempo,1))] motion-safe:details-content:ease-[cubic-bezier(0.4,0,0.2,1)] motion-safe:open:details-content:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:open:details-content:delay-0 motion-safe:open:details-content:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:hidden"
            >
                <summary
                    class="-me-2.5 grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/8 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden"
                >
                    <span class="sr-only">{menuLabel}</span>
                    <HamburgerBars morph={icon} class="size-6" />
                </summary>

                <div
                    class="min-h-0 motion-safe:transition-opacity motion-safe:duration-[calc(130ms*var(--motion-tempo,1))] motion-safe:group-not-open/menu:opacity-0"
                >
                    <nav
                        aria-label="Primary"
                        class="flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain px-4 pt-2 pb-5 font-medium sm:px-6"
                    >
                        {#each links as link, i (link.href + link.label)}
                            <a
                                href={link.href}
                                style:--i={i}
                                class="rounded-xl -mx-3 px-3 py-3 outline-none hover:bg-foreground/8 focus-visible:bg-foreground/8 motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0"
                            >
                                {link.label}
                            </a>
                        {/each}
                        {#if cta}<div
                                style:--i={links.length}
                                class="motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0"
                            >
                                <ActionButton
                                    size="lg"
                                    href={cta.href}
                                    variant={cta.variant}
                                    effect="none"
                                    class="mt-3 w-full"
                                >
                                    {cta.label}
                                </ActionButton>
                            </div>{/if}
                    </nav>
                </div>
            </details>
        </div>
    </div>
</header>
