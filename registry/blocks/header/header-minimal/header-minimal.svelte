<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = { label: string; href: string };

    export type HeaderMinimalPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderMinimalProps = WithElementRef<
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
        position?: HeaderMinimalPosition;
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
        icon = 'pair',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderMinimalProps = $props();
</script>

<header
    bind:this={ref}
    data-tlxk="header-minimal"
    data-position={position}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'border-b not-data-[position=static]:bg-background/80 not-data-[position=static]:backdrop-blur-md',
        className,
    )}
>
    <div
        class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
    >
        <a href="/" class="font-semibold">
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        <nav
            aria-label="Primary"
            class="group/nav relative hidden self-stretch text-sm font-medium [anchor-scope:--header-minimal] before:absolute before:left-[anchor(--header-minimal_left,0px)] before:hidden before:w-[anchor-size(--header-minimal_width,0px)] before:-bottom-px before:h-0.5 before:bg-foreground supports-[anchor-scope:--a]:has-[a:is(:hover,:focus-visible,[aria-current=page])]:before:block motion-safe:before:transition-[left,width] motion-safe:before:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:flex"
        >
            {#each links as link (link.href + link.label)}
                <a
                    href={link.href}
                    aria-current={link.href === current ? 'page' : undefined}
                    class="flex items-center px-3 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:text-foreground aria-[current=page]:text-foreground hover:[anchor-name:--header-minimal] focus-visible:[anchor-name:--header-minimal] group-not-has-[a:is(:hover,:focus-visible)]/nav:aria-[current=page]:[anchor-name:--header-minimal]"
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
                >
                    {cta.label}
                </ActionButton>
            </div>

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
                                aria-current={link.href === current
                                    ? 'page'
                                    : undefined}
                                style:--i={i}
                                class="border-b py-4 last-of-type:border-b-0 outline-none hover:text-muted-foreground focus-visible:text-muted-foreground aria-[current=page]:text-muted-foreground motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0"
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
                                class="mt-3 w-full"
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
