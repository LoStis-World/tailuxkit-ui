<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = { label: string; href: string };

    export type HeaderBoldPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderBoldProps = WithElementRef<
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
        position?: HeaderBoldPosition;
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
        current,
        cta = { label: 'Get started', href: '#' },
        menuLabel = 'Menu',
        icon = 'slash',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderBoldProps = $props();
</script>

<header
    bind:this={ref}
    data-tlxk="header-bold"
    data-position={position}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'bg-foreground text-background',
        className,
    )}
>
    <div
        class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
    >
        <a href="/" class="font-bold tracking-tight">
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        <nav
            aria-label="Primary"
            class="group/nav relative isolate hidden self-stretch text-sm font-semibold [anchor-scope:--header-bold] before:absolute before:left-[anchor(--header-bold_left,0px)] before:hidden before:w-[anchor-size(--header-bold_width,0px)] before:inset-y-0 before:-z-1 before:bg-background supports-[anchor-scope:--a]:has-[a:is(:hover,:focus-visible,[aria-current=page])]:before:block motion-safe:before:transition-[left,width] motion-safe:before:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:flex"
        >
            {#each links as link (link.href + link.label)}
                <a
                    href={link.href}
                    aria-current={link.href === current ? 'page' : undefined}
                    class="flex items-center px-5 transition-colors outline-none hover:text-foreground focus-visible:text-foreground group-not-has-[a:is(:hover,:focus-visible)]/nav:aria-[current=page]:text-foreground not-supports-[anchor-scope:--a]:hover:bg-background not-supports-[anchor-scope:--a]:focus-visible:bg-background not-supports-[anchor-scope:--a]:aria-[current=page]:bg-background hover:[anchor-name:--header-bold] focus-visible:[anchor-name:--header-bold] group-not-has-[a:is(:hover,:focus-visible)]/nav:aria-[current=page]:[anchor-name:--header-bold]"
                >
                    {link.label}
                </a>
            {/each}
        </nav>

        <div class="flex items-center gap-3">
            {@render actions?.()}
            <div class="hidden md:block">
                <ActionButton
                    href={cta.href}
                    variant={cta.variant}
                    effect={cta.effect ?? 'none'}
                    class={cta.variant
                        ? undefined
                        : 'bg-background text-foreground hover:bg-background/90'}
                >
                    {cta.label}
                </ActionButton>
            </div>

            <details
                {@attach detailsMenu}
                class="group/menu details-content:absolute details-content:inset-x-0 details-content:top-full details-content:bg-foreground open:details-content:shadow-lg details-content:grid details-content:grid-rows-[0fr] details-content:overflow-clip open:details-content:grid-rows-[1fr] motion-safe:details-content:transition-[grid-template-rows,box-shadow,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(380ms*var(--motion-tempo,1))] motion-safe:details-content:delay-[calc(60ms*var(--motion-tempo,1))] motion-safe:details-content:ease-[cubic-bezier(0.4,0,0.2,1)] motion-safe:open:details-content:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:open:details-content:delay-0 motion-safe:open:details-content:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:hidden"
            >
                <summary
                    class="-me-2.5 grid size-11 place-items-center outline-none focus-visible:ring-[3px] focus-visible:ring-background/60 cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden"
                >
                    <span class="sr-only">{menuLabel}</span>
                    <HamburgerBars morph={icon} class="size-7" />
                </summary>

                <div
                    class="min-h-0 motion-safe:transition-opacity motion-safe:duration-[calc(130ms*var(--motion-tempo,1))] motion-safe:group-not-open/menu:opacity-0"
                >
                    <nav
                        aria-label="Primary"
                        class="flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain border-t border-background/20 px-4 pt-3 pb-5 font-heading text-4xl font-bold tracking-tight sm:px-6"
                    >
                        {#each links as link, i (link.href + link.label)}
                            <a
                                href={link.href}
                                aria-current={link.href === current
                                    ? 'page'
                                    : undefined}
                                style:--i={i}
                                class="py-2.5 outline-none hover:text-background/70 focus-visible:text-background/70 aria-[current=page]:text-background/70 motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0"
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
                                class={cn(
                                    'mt-5 w-full',
                                    !cta.variant &&
                                        'bg-background text-foreground hover:bg-background/90',
                                )}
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
