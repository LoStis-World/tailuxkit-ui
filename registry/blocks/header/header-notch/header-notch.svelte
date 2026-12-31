<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = { label: string; href: string };

    export type HeaderNotchPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderNotchProps = WithElementRef<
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
        position?: HeaderNotchPosition;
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
        icon = 'pair',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderNotchProps = $props();

    const pill =
        'rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50';
</script>

<header
    bind:this={ref}
    data-tlxk="header-notch"
    data-position={position}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'w-full p-3 not-data-[position=static]:bg-background',
        className,
    )}
>
    <div class="mx-auto h-16 max-w-7xl">
        <div
            class="relative rounded-2xl bg-muted [anchor-scope:--header-notch] has-[details[open]]:shadow-lg motion-safe:transition-shadow motion-safe:duration-500"
        >
            <div
                class="flex h-16 items-center justify-between gap-4 ps-5 pe-3 max-md:pe-16"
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
                    data-tlxk="header-notch-nav"
                    class="group/nav hidden h-full items-stretch text-sm font-medium md:flex"
                >
                    <span
                        aria-hidden="true"
                        data-tlxk="header-notch-cut"
                        class="pointer-events-none absolute top-0 left-[anchor(--header-notch_left,50%)] hidden h-3.5 w-[anchor-size(--header-notch_width,0px)] rounded-b-[0.375rem] bg-background opacity-0 group-has-[a:is(:hover,:focus-visible,[aria-current=page])]/nav:opacity-100 before:absolute before:top-0 before:right-[calc(100%-0.5px)] before:size-2 before:bg-[radial-gradient(circle_0.5rem_at_0_100%,transparent_calc(100%-0.5px),var(--background))] after:absolute after:top-0 after:left-[calc(100%-0.5px)] after:size-2 after:bg-[radial-gradient(circle_0.5rem_at_100%_100%,transparent_calc(100%-0.5px),var(--background))] supports-[left:anchor(--a_left)]:block motion-safe:transition-[left,width,opacity] motion-safe:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))]"
                    ></span>
                    {#each links as link (link.href + link.label)}
                        <a
                            href={link.href}
                            aria-current={link.href === current
                                ? 'page'
                                : undefined}
                            class="group/link flex items-center rounded-lg px-5 text-muted-foreground transition-colors outline-none hover:text-foreground hover:[anchor-name:--header-notch] focus-visible:text-foreground focus-visible:[anchor-name:--header-notch] aria-[current=page]:text-foreground group-not-has-[a:is(:hover,:focus-visible)]/nav:aria-[current=page]:[anchor-name:--header-notch]"
                        >
                            <span
                                class="block h-[1lh] overflow-clip rounded-sm outline-offset-4 outline-ring group-focus-visible/link:outline-2"
                            >
                                <span
                                    class="block motion-safe:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-safe:transition-[translate] motion-safe:group-hover/link:-translate-y-full motion-safe:group-focus-visible/link:-translate-y-full"
                                >
                                    {link.label}
                                </span>
                                <span
                                    aria-hidden="true"
                                    class="block motion-safe:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-safe:transition-[translate] motion-safe:group-hover/link:-translate-y-full motion-safe:group-focus-visible/link:-translate-y-full"
                                >
                                    {link.label}
                                </span>
                            </span>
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
                                'rounded-xl',
                                cta.variant === 'link' && 'text-current',
                            )}
                        >
                            {cta.label}
                        </ActionButton>
                    </div>
                </div>
            </div>
            <details
                {@attach detailsMenu}
                class="group/menu details-content:grid details-content:grid-rows-[0fr] details-content:overflow-clip open:details-content:grid-rows-[1fr] motion-safe:details-content:transition-[grid-template-rows,box-shadow,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(380ms*var(--motion-tempo,1))] motion-safe:details-content:delay-[calc(60ms*var(--motion-tempo,1))] motion-safe:details-content:ease-[cubic-bezier(0.4,0,0.2,1)] motion-safe:open:details-content:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:open:details-content:delay-0 motion-safe:open:details-content:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:hidden"
            >
                <summary
                    class="absolute top-2.5 right-2.5 grid size-11 place-items-center rounded-xl bg-background outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden"
                >
                    <span class="sr-only">{menuLabel}</span>
                    <HamburgerBars morph={icon} class="size-6" />
                </summary>

                <div
                    class="min-h-0 motion-safe:transition-opacity motion-safe:duration-[calc(130ms*var(--motion-tempo,1))] motion-safe:group-not-open/menu:opacity-0"
                >
                    <nav
                        aria-label="Primary"
                        class="flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain gap-1 p-2.5 pt-1 font-medium"
                    >
                        {#each links as link, i (link.href + link.label)}
                            <a
                                href={link.href}
                                aria-current={link.href === current
                                    ? 'page'
                                    : undefined}
                                style:--i={i}
                                class="rounded-xl px-3 py-3 hover:bg-background/60 aria-[current=page]:bg-background outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0"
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
                                    'mt-1.5 w-full rounded-xl',
                                    cta.variant === 'link' && 'text-current',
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
