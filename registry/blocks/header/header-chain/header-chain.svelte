<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderChainLink = { label: string; href: string };

    export type HeaderChainPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderChainProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        links?: HeaderChainLink[];
        current?: string;
        locale?: string;
        locales?: HeaderChainLink[];
        cta?: HeaderChainLink;
        goo?: boolean;
        glide?: boolean;
        merge?: boolean;
        menuLabel?: string;
        icon?: HamburgerIconMorph;
        position?: HeaderChainPosition;
    };
</script>

<script lang="ts">
    import { Gooey } from '@/components/gooey';
    import { cn } from '@/lib/utils.js';
    import { detailsMenu } from '@/lib/details-menu.js';
    import { HamburgerBars } from '@/components/hamburger-icon';

    const defaultLinks: HeaderChainLink[] = [
        { label: 'Home', href: '#home' },
        { label: 'Product', href: '#product' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'About', href: '#about' },
    ];

    const defaultLocales: HeaderChainLink[] = [
        { label: 'English', href: '#en' },
        { label: 'Deutsch', href: '#de' },
        { label: 'Norsk', href: '#no' },
    ];

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        links = defaultLinks,
        current = '#home',
        locale = 'EN',
        locales = defaultLocales,
        cta = { label: 'Get started', href: '#' },
        goo = true,
        glide = true,
        merge = false,
        menuLabel = 'Menu',
        icon = 'dots',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderChainProps = $props();

    const uid = $props.id();
    const filter = `header-chain-${uid}`;

    let hovered = $state<string | null>(null);
    const highlight = $derived(hovered ?? current);

    function hoverLink(event: Event) {
        const link = (event.target as Element).closest('a');

        if (glide && link) {
            hovered = link.getAttribute('href');
        }
    }

    function leaveNav(event: FocusEvent | PointerEvent) {
        const next = 'relatedTarget' in event ? event.relatedTarget : null;

        if (
            !(next instanceof Node) ||
            !(event.currentTarget as HTMLElement).contains(next)
        ) {
            hovered = null;
        }
    }

    function glideTo(nav: HTMLElement) {
        if (!glide) {
            return;
        }

        const href = highlight;

        const measure = () => {
            const link = [...nav.querySelectorAll('a')].find(
                (item) => item.getAttribute('href') === href,
            );

            if (!link) {
                delete nav.dataset.glide;

                return;
            }

            nav.style.setProperty('--glide-x', `${link.offsetLeft}px`);
            nav.style.setProperty('--glide-w', `${link.offsetWidth}px`);
            nav.dataset.glide = '';
        };

        measure();
        document.fonts?.ready.then(measure);
    }

    function scrollFallback(node: HTMLElement) {
        if (!merge || CSS.supports('animation-timeline', 'scroll()')) {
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

    const focus =
        'outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50';

    const pill = 'flex h-12 shrink-0 items-center rounded-full';

    const shape =
        'relative bg-foreground not-first:before:absolute not-first:before:inset-y-0 not-first:before:-left-[calc(var(--chain-gap)+4px)] not-first:before:w-[calc(var(--chain-gap)+8px)] not-first:before:bg-inherit not-first:before:opacity-(--chain-merge) not-first:before:[mask:radial-gradient(circle_at_50%_0,transparent_16px,#000_16.5px)_top/100%_51%_no-repeat,radial-gradient(circle_at_50%_100%,transparent_16px,#000_16.5px)_bottom/100%_51%_no-repeat]';

    const parts = {
        brand: 'min-w-12 justify-center px-1.5',
        nav: 'gap-1 px-1.5 max-md:hidden',
        link: 'px-4 py-2 text-sm font-medium',
        menu: 'w-12 justify-center md:hidden',
        locale: 'gap-1.5 px-4 text-sm font-medium max-md:hidden',
        cta: 'px-1.5 max-md:hidden',
        ctaInner: 'flex h-9 items-center px-4 text-sm font-medium',
        arrow: 'w-12 justify-center',
    };
</script>

{#snippet brandMark()}
    {#if brand}
        {@render brand()}
    {:else}
        <span
            aria-hidden="true"
            class="size-9 rounded-full bg-[conic-gradient(from_200deg,var(--primary),var(--action),var(--primary))]"
        ></span>
        <span class="sr-only">{name}</span>
    {/if}
{/snippet}

{#snippet arrowIcon()}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-4"
    >
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
{/snippet}

{#snippet globeIcon()}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-4"
    >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
    </svg>
{/snippet}

{#snippet chevronIcon()}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-3.5 transition-transform group-open/locale:rotate-180"
    >
        <path d="m6 9 6 6 6-6" />
    </svg>
{/snippet}

<header
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="header-chain"
    data-position={position}
    data-merge={merge || undefined}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-4 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'page-scroll flex justify-center px-4 [--chain-gap:calc(0.75rem+(1-var(--chain-merge))*1rem)] [--chain-merge:1] data-merge:motion-safe:[--chain-merge:var(--page-scroll)]',
        className,
    )}
>
    {#if goo}
        <Gooey id={filter} blur={6} />
    {/if}

    <div class="grid text-background">
        <div
            aria-hidden="true"
            data-tlxk="header-chain-shape"
            style:filter={goo ? `url(#${filter})` : undefined}
            class="pointer-events-none flex items-center gap-(--chain-gap) text-transparent col-start-1 row-start-1"
        >
            <span class={cn(pill, shape, parts.brand)}>
                <span class="invisible flex items-center">
                    {@render brandMark()}
                </span>
            </span>
            <span class={cn(pill, shape, parts.nav)}>
                {#each links as link (link.href + link.label)}
                    <span class={parts.link}>{link.label}</span>
                {/each}
            </span>
            <span class={cn(pill, shape, parts.menu)}></span>
            {#if locales.length}
                <span class={cn(pill, shape, parts.locale)}>
                    <span class="size-4"></span>{locale}<span class="size-3.5"
                    ></span>
                </span>
            {/if}
            <span class={cn(pill, shape, parts.cta)}>
                <span class={parts.ctaInner}>{cta.label}</span>
            </span>
            <span class={cn(pill, shape, parts.arrow)}></span>
        </div>

        <div
            data-tlxk="header-chain-row"
            class="relative flex items-center gap-(--chain-gap) col-start-1 row-start-1"
        >
            <a href="/" class={cn(pill, parts.brand, focus)}>
                {@render brandMark()}
            </a>

            <nav
                {@attach glideTo}
                aria-label="Primary"
                data-tlxk="header-chain-nav"
                class={cn('group/nav relative', pill, parts.nav)}
                onpointerover={hoverLink}
                onfocusin={hoverLink}
                onpointerleave={leaveNav}
                onfocusout={leaveNav}
            >
                <span
                    aria-hidden="true"
                    data-tlxk="header-chain-glide"
                    class="absolute inset-y-1.5 left-0 hidden w-(--glide-w) translate-x-(--glide-x) rounded-full bg-background transition-[translate,width] duration-[calc(300ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] group-data-glide/nav:block motion-reduce:transition-none"
                ></span>
                {#each links as link (link.href + link.label)}
                    <a
                        href={link.href}
                        aria-current={link.href === current
                            ? 'page'
                            : undefined}
                        data-highlight={link.href === highlight || undefined}
                        class={cn(
                            'relative rounded-full text-background/75 transition-colors hover:bg-background/15 hover:text-background data-highlight:bg-background data-highlight:text-foreground group-data-glide/nav:data-highlight:bg-transparent',
                            parts.link,
                            focus,
                        )}
                    >
                        {link.label}
                    </a>
                {/each}
            </nav>

            <details
                {@attach detailsMenu}
                class="group/menu details-content:absolute details-content:top-full details-content:grid details-content:grid-rows-[0fr] details-content:overflow-clip details-content:rounded-[1.75rem] open:details-content:grid-rows-[1fr] details-content:left-1/2 details-content:mt-3 details-content:w-12 details-content:-translate-x-1/2 details-content:justify-center details-content:bg-foreground details-content:shadow-lg open:details-content:w-56 details-content:opacity-0 open:details-content:opacity-100 motion-safe:details-content:transition-[opacity,grid-template-rows,width,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(160ms*var(--motion-tempo,1)),calc(380ms*var(--motion-tempo,1)),calc(380ms*var(--motion-tempo,1)),calc(380ms*var(--motion-tempo,1))] motion-safe:details-content:delay-[calc(200ms*var(--motion-tempo,1)),calc(60ms*var(--motion-tempo,1)),calc(60ms*var(--motion-tempo,1)),calc(60ms*var(--motion-tempo,1))] motion-safe:details-content:ease-[cubic-bezier(0.4,0,0.2,1)] motion-safe:open:details-content:duration-[calc(150ms*var(--motion-tempo,1)),calc(500ms*var(--motion-tempo,1)),calc(500ms*var(--motion-tempo,1)),calc(500ms*var(--motion-tempo,1))] motion-safe:open:details-content:delay-0 motion-safe:open:details-content:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:hidden"
            >
                <summary
                    class={cn(
                        pill,
                        parts.menu,
                        'list-none [&::-webkit-details-marker]:hidden',
                        focus,
                    )}
                >
                    <span class="sr-only">{menuLabel}</span>
                    <HamburgerBars morph={icon} />
                </summary>

                <div
                    class="min-h-0 motion-safe:transition-opacity motion-safe:duration-[calc(130ms*var(--motion-tempo,1))] motion-safe:group-not-open/menu:opacity-0"
                >
                    <nav
                        aria-label="Primary"
                        class="flex max-h-[calc(100dvh-7rem)] w-56 flex-col gap-1 overflow-y-auto overscroll-contain p-2 font-medium"
                    >
                        {#each links as link, i (link.href + link.label)}
                            <a
                                href={link.href}
                                aria-current={link.href === current
                                    ? 'page'
                                    : undefined}
                                style:--i={i}
                                class={cn(
                                    'motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0',
                                    'rounded-full px-5 py-2.5 text-background/75 hover:bg-background/15 hover:text-background aria-[current=page]:bg-background aria-[current=page]:text-foreground',
                                    focus,
                                )}
                            >
                                {link.label}
                            </a>
                        {/each}
                        <a
                            href={cta.href}
                            style:--i={links.length}
                            class={cn(
                                'motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0',
                                'mt-1 rounded-full bg-action px-4 py-3 text-center text-action-foreground',
                                focus,
                            )}
                        >
                            {cta.label}
                        </a>
                    </nav>
                </div>
            </details>

            {#if locales.length}
                <details
                    {@attach detailsMenu}
                    class="group/locale relative motion-safe:details-content:transition-[content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(150ms*var(--motion-tempo,1))] max-md:hidden"
                >
                    <summary
                        class={cn(
                            pill,
                            parts.locale,
                            'list-none text-background/75 transition-colors hover:text-background [&::-webkit-details-marker]:hidden',
                            focus,
                        )}
                    >
                        {@render globeIcon()}
                        {locale}
                        {@render chevronIcon()}
                        <span class="sr-only">Change language</span>
                    </summary>
                    <ul
                        class="absolute top-full left-1/2 mt-3 flex w-40 -translate-x-1/2 flex-col gap-1 rounded-3xl bg-foreground p-2 text-sm font-medium shadow-lg group-not-open/locale:-translate-y-1 group-not-open/locale:opacity-0 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-safe:group-open/locale:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:group-open/locale:starting:-translate-y-1 motion-safe:group-open/locale:starting:opacity-0"
                    >
                        {#each locales as item (item.href)}
                            <li>
                                <a
                                    href={item.href}
                                    class={cn(
                                        'block rounded-full px-4 py-2 text-background/75 hover:bg-background/15 hover:text-background',
                                        focus,
                                    )}
                                >
                                    {item.label}
                                </a>
                            </li>
                        {/each}
                    </ul>
                </details>
            {/if}

            <a
                href={cta.href}
                data-tlxk="header-chain-cta"
                class={cn(
                    'group/cta flex items-center gap-(--chain-gap) rounded-full text-action-foreground',
                    focus,
                )}
            >
                <span class={cn(pill, parts.cta)}>
                    <span
                        class={cn(
                            parts.ctaInner,
                            'rounded-full bg-action transition-colors group-hover/cta:bg-[color-mix(in_oklab,var(--action),black_12%)]',
                        )}
                    >
                        {cta.label}
                    </span>
                </span>
                <span class={cn(pill, parts.arrow)}>
                    <span
                        class="grid size-9 place-items-center rounded-full bg-action transition-[background-color,translate] group-hover/cta:translate-x-0.5 group-hover/cta:bg-[color-mix(in_oklab,var(--action),black_12%)]"
                    >
                        {@render arrowIcon()}
                    </span>
                </span>
            </a>
        </div>
    </div>
</header>
