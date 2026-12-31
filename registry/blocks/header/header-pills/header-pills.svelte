<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = { label: string; href: string };

    export type HeaderPillsPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderPillsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        links?: HeaderLink[];
        current?: string;
        cta?: ActionLink;
        menuLabel?: string;
        icon?: HamburgerIconMorph;
        position?: HeaderPillsPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { detailsMenu } from '@/lib/details-menu.js';
    import { HamburgerBars } from '@/components/hamburger-icon';
    import { ActionButton } from '@/components/action-button';

    const defaultLinks: HeaderLink[] = [
        { label: 'Product', href: '#product' },
        { label: 'Features', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'About', href: '#about' },
    ];

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        links = defaultLinks,
        current = '#product',
        cta = { label: 'Get started', href: '#' },
        menuLabel = 'Menu',
        icon = 'dots',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderPillsProps = $props();

    const pill =
        'rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50';
</script>

<header
    bind:this={ref}
    data-tlxk="header-pills"
    data-position={position}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'w-full not-data-[position=static]:bg-background/80 not-data-[position=static]:backdrop-blur-md',
        className,
    )}
>
    <div
        class="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 md:grid md:grid-cols-[1fr_auto_1fr]"
    >
        <a href="/" class={cn('font-semibold', pill)}>
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        <nav
            aria-label="Primary"
            data-tlxk="header-pills-nav"
            class="group/nav relative isolate hidden items-center gap-1 rounded-full border bg-muted p-1 text-sm font-medium [anchor-scope:--header-pills] before:absolute before:left-[anchor(--header-pills_left,0px)] before:hidden before:w-[anchor-size(--header-pills_width,0px)] before:inset-y-1 before:-z-1 before:rounded-full before:bg-background before:shadow-sm supports-[anchor-scope:--a]:has-[a:is(:hover,:focus-visible,[aria-current=page])]:before:block motion-safe:before:transition-[left,width] motion-safe:before:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:flex"
        >
            {#each links as link (link.href + link.label)}
                <a
                    href={link.href}
                    aria-current={link.href === current ? 'page' : undefined}
                    class={cn(
                        'px-4 py-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground aria-[current=page]:text-foreground not-supports-[anchor-scope:--a]:hover:bg-background/60 not-supports-[anchor-scope:--a]:aria-[current=page]:bg-background hover:[anchor-name:--header-pills] focus-visible:[anchor-name:--header-pills] group-not-has-[a:is(:hover,:focus-visible)]/nav:aria-[current=page]:[anchor-name:--header-pills]',
                        pill,
                    )}
                >
                    {link.label}
                </a>
            {/each}
        </nav>

        <div class="flex items-center justify-end gap-3">
            {@render actions?.()}
            <div class="max-md:hidden">
                <ActionButton
                    size="lg"
                    href={cta.href}
                    variant={cta.variant}
                    effect={cta.effect ?? 'none'}
                    class={cn(
                        'gap-2',
                        cta.effect && cta.effect !== 'none'
                            ? ''
                            : 'ps-4 pe-1.5',
                        pill,
                    )}
                >
                    {cta.label}{#if !cta.effect || cta.effect === 'none'}
                        <span
                            aria-hidden="true"
                            class={cn(
                                'grid size-7 place-items-center rounded-full',
                                cta.variant
                                    ? 'bg-current/15'
                                    : 'bg-action-foreground text-action',
                            )}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="size-4"
                            >
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </span>
                    {/if}
                </ActionButton>
            </div>

            <details
                {@attach detailsMenu}
                class="group/menu details-content:absolute details-content:top-full details-content:grid details-content:grid-rows-[0fr] details-content:overflow-clip details-content:rounded-[1.75rem] open:details-content:grid-rows-[1fr] details-content:inset-x-4 details-content:border details-content:border-border details-content:bg-background details-content:opacity-0 open:details-content:opacity-100 motion-safe:details-content:transition-[opacity,grid-template-rows,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(160ms*var(--motion-tempo,1)),calc(380ms*var(--motion-tempo,1)),calc(380ms*var(--motion-tempo,1))] motion-safe:details-content:delay-[calc(200ms*var(--motion-tempo,1)),calc(60ms*var(--motion-tempo,1)),calc(60ms*var(--motion-tempo,1))] motion-safe:details-content:ease-[cubic-bezier(0.4,0,0.2,1)] motion-safe:open:details-content:duration-[calc(150ms*var(--motion-tempo,1)),calc(500ms*var(--motion-tempo,1)),calc(500ms*var(--motion-tempo,1))] motion-safe:open:details-content:delay-0 motion-safe:open:details-content:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:hidden"
            >
                <summary
                    class="grid size-11 place-items-center rounded-full border bg-muted outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden"
                >
                    <span class="sr-only">{menuLabel}</span>
                    <HamburgerBars morph={icon} class="size-5" />
                </summary>

                <div
                    class="min-h-0 motion-safe:transition-opacity motion-safe:duration-[calc(130ms*var(--motion-tempo,1))] motion-safe:group-not-open/menu:opacity-0"
                >
                    <nav
                        aria-label="Primary"
                        class="flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain gap-1 p-2 font-medium"
                    >
                        {#each links as link, i (link.href + link.label)}
                            <a
                                href={link.href}
                                aria-current={link.href === current
                                    ? 'page'
                                    : undefined}
                                style:--i={i}
                                class="rounded-full px-5 py-3 hover:bg-muted aria-[current=page]:bg-muted outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0"
                            >
                                {link.label}
                            </a>
                        {/each}
                        <div
                            style:--i={links.length}
                            class="motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0"
                        >
                            <ActionButton
                                size="lg"
                                href={cta.href}
                                variant={cta.variant}
                                effect="none"
                                class={cn('mt-1 w-full', pill)}
                            >
                                {cta.label}
                            </ActionButton>
                        </div>
                    </nav>
                </div>
            </details>
        </div>
    </div>
</header>
