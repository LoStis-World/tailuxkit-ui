<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = { label: string; href: string };

    export type HeaderFloatingPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderFloatingProps = WithElementRef<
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
        position?: HeaderFloatingPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { buttonVariants } from '@/components/ui/button';
    import { detailsMenu } from '@/lib/details-menu.js';
    import { ActionButton } from '@/components/action-button';
    import { HamburgerBars } from '@/components/hamburger-icon';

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
    }: HeaderFloatingProps = $props();

    const focus =
        'outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50';
</script>

<header
    bind:this={ref}
    data-tlxk="header-floating"
    data-position={position}
    {...restProps}
    class={cn(
        'group/header sticky inset-x-0 top-4 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'mx-auto h-14 w-full max-w-4xl px-4',
        'before:pointer-events-none before:fixed before:inset-0 before:-z-1 before:bg-background/80 before:opacity-0 has-[[data-menu][open]]:before:opacity-100 motion-safe:before:transition-opacity motion-safe:before:duration-[calc(400ms*var(--motion-tempo,1))] md:before:hidden',
        className,
    )}
>
    <div
        class="relative rounded-[1.75rem] border bg-background/80 shadow-lg backdrop-blur-md transition-colors duration-300 has-[[data-menu][open]]:bg-background"
    >
        <div
            class="flex h-13.5 items-center justify-between gap-4 ps-5 pe-1.5 max-md:pe-28 max-[22rem]:pe-15"
        >
            <a href="/" class={cn('rounded-sm font-semibold', focus)}>
                {#if brand}
                    {@render brand()}
                {:else}
                    {name}
                {/if}
            </a>

            <nav
                aria-label="Primary"
                class="group/nav relative isolate hidden items-center text-sm font-medium [anchor-scope:--header-floating] before:absolute before:inset-y-0 before:left-[anchor(--header-floating_left,0px)] before:-z-1 before:hidden before:w-[anchor-size(--header-floating_width,0px)] before:rounded-full before:bg-foreground/8 supports-[anchor-scope:--a]:has-[a:is(:hover,:focus-visible,[aria-current=page])]:before:block motion-safe:before:transition-[left,width] motion-safe:before:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:flex"
            >
                {#each links as link (link.href + link.label)}
                    <a
                        href={link.href}
                        aria-current={link.href === current
                            ? 'page'
                            : undefined}
                        class={cn(
                            'rounded-full px-4 py-2 text-muted-foreground transition-colors hover:text-foreground hover:[anchor-name:--header-floating] focus-visible:text-foreground focus-visible:[anchor-name:--header-floating] aria-[current=page]:text-foreground group-not-has-[a:is(:hover,:focus-visible)]/nav:aria-[current=page]:[anchor-name:--header-floating] not-supports-[anchor-scope:--a]:hover:bg-foreground/8 not-supports-[anchor-scope:--a]:aria-[current=page]:bg-foreground/8',
                            focus,
                        )}
                    >
                        {link.label}
                    </a>
                {/each}
            </nav>

            <div class="flex items-center gap-2">
                {@render actions?.()}
                <ActionButton
                    size="lg"
                    href={cta.href}
                    variant={cta.variant}
                    effect={cta.effect ?? 'none'}
                    class="rounded-full max-md:hidden"
                >
                    {cta.label}
                </ActionButton>
            </div>
        </div>

        <details
            {@attach detailsMenu}
            data-menu
            class="group/menu details-content:grid details-content:overflow-clip details-content:rounded-b-[1.6875rem] details-content:grid-rows-[0fr] open:details-content:grid-rows-[1fr] motion-safe:details-content:transition-[grid-template-rows,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(380ms*var(--motion-tempo,1))] motion-safe:details-content:delay-[calc(60ms*var(--motion-tempo,1))] motion-safe:details-content:ease-[cubic-bezier(0.4,0,0.2,1)] motion-safe:open:details-content:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:open:details-content:delay-0 motion-safe:open:details-content:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:hidden"
        >
            <summary
                class={cn(
                    buttonVariants({ variant: 'ghost', size: 'lg' }),
                    'absolute top-1.75 right-1.75 cursor-pointer list-none gap-2.5 select-none hover:bg-foreground/8 max-[22rem]:px-0 [&::-webkit-details-marker]:hidden hover:text-current',
                    focus,
                )}
            >
                <span class="max-[22rem]:sr-only">{menuLabel}</span>
                <HamburgerBars morph={icon} class="size-6" />
            </summary>

            <div
                class="min-h-0 motion-safe:transition-opacity motion-safe:duration-[calc(130ms*var(--motion-tempo,1))] motion-safe:group-not-open/menu:opacity-0"
            >
                <nav
                    aria-label="Primary"
                    class="flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain p-2 pt-1 font-medium"
                >
                    {#each links as link, i (link.href + link.label)}
                        <a
                            href={link.href}
                            aria-current={link.href === current
                                ? 'page'
                                : undefined}
                            style:--i={i}
                            class="rounded-[1.25rem] px-3 py-3 outline-none hover:bg-foreground/8 focus-visible:bg-foreground/8 aria-[current=page]:bg-foreground/8 motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0"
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
                            class="mt-2 w-full rounded-[1.25rem]"
                        >
                            {cta.label}
                        </ActionButton>
                    </div>
                </nav>
            </div>
        </details>
    </div>
</header>
