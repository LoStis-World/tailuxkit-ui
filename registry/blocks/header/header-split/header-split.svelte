<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = { label: string; href: string };

    export type HeaderSplitPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderSplitProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        links?: HeaderLink[];
        secondary?: HeaderLink | null;
        cta?: ActionLink;
        menuLabel?: string;
        icon?: HamburgerIconMorph;
        position?: HeaderSplitPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { detailsMenu } from '@/lib/details-menu.js';
    import { HamburgerBars } from '@/components/hamburger-icon';
    import { ActionButton } from '@/components/action-button';

    const defaultLinks: HeaderLink[] = [
        { label: 'Product', href: '#' },
        { label: 'Templates', href: '#' },
        { label: 'Pricing', href: '#' },
        { label: 'Blog', href: '#' },
    ];

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        links = defaultLinks,
        secondary = { label: 'Log in', href: '#' },
        cta = { label: 'Get started', href: '#' },
        menuLabel = 'Menu',
        icon = 'pair',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderSplitProps = $props();

    const link =
        'relative rounded-sm px-3 py-2 text-muted-foreground transition-colors outline-none after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-current hover:text-foreground hover:after:origin-left hover:after:scale-x-100 focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-safe:after:transition-[scale] motion-safe:after:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:after:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]';
</script>

<header
    bind:this={ref}
    data-tlxk="header-split"
    data-position={position}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'w-full not-data-[position=static]:bg-background/80 not-data-[position=static]:backdrop-blur-md',
        className,
    )}
>
    <div
        class="mx-auto grid h-18 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 max-[24rem]:gap-2 px-4 sm:px-6"
    >
        <nav
            aria-label="Primary"
            class="hidden items-center gap-1 text-sm font-medium md:flex"
        >
            {#each links as item (item.href + item.label)}
                <a href={item.href} class={link}>{item.label}</a>
            {/each}
        </nav>

        <details
            {@attach detailsMenu}
            class="group/menu details-content:absolute details-content:inset-x-0 details-content:top-full details-content:bg-background open:details-content:shadow-lg details-content:grid details-content:grid-rows-[0fr] details-content:overflow-clip open:details-content:grid-rows-[1fr] motion-safe:details-content:transition-[grid-template-rows,box-shadow,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(380ms*var(--motion-tempo,1))] motion-safe:details-content:delay-[calc(60ms*var(--motion-tempo,1))] motion-safe:details-content:ease-[cubic-bezier(0.4,0,0.2,1)] motion-safe:open:details-content:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:open:details-content:delay-0 motion-safe:open:details-content:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:hidden"
        >
            <summary
                class="-ms-2.5 grid size-11 place-items-center rounded-full transition-colors hover:bg-foreground/8 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden"
            >
                <span class="sr-only">{menuLabel}</span>
                <HamburgerBars morph={icon} class="size-6" />
            </summary>

            <div
                class="min-h-0 motion-safe:transition-opacity motion-safe:duration-[calc(130ms*var(--motion-tempo,1))] motion-safe:group-not-open/menu:opacity-0"
            >
                <nav
                    aria-label="Primary"
                    class="flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain items-center gap-1 px-4 pt-6 pb-10 text-center font-heading text-3xl font-semibold tracking-tight"
                >
                    {#each links as link, i (link.href + link.label)}
                        <a
                            href={link.href}
                            style:--i={i}
                            class="rounded-lg px-4 py-2 hover:text-muted-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0"
                        >
                            {link.label}
                        </a>
                    {/each}
                    {#if secondary}<a
                            href={secondary.href}
                            style:--i={links.length}
                            class="mt-6 rounded-lg px-4 py-2 font-sans text-base font-medium tracking-normal text-muted-foreground hover:text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-safe:transition-[translate,opacity] motion-safe:duration-0 motion-safe:delay-[calc(300ms*var(--motion-tempo,1))] motion-safe:group-open/menu:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:translate-y-3 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:delay-[calc(var(--i)*40ms+60ms)] motion-safe:group-open/menu:starting:translate-y-3 motion-safe:group-open/menu:starting:opacity-0"
                        >
                            {secondary.label}
                        </a>{/if}
                </nav>
            </div>
        </details>

        <a
            href="/"
            class="rounded-sm text-xl max-[22.5rem]:text-base font-bold tracking-tight uppercase outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        <div class="flex items-center justify-end gap-2">
            {@render actions?.()}
            {#if secondary}
                <a
                    href={secondary.href}
                    class={cn(
                        link,
                        'hidden text-sm font-medium md:inline-flex',
                    )}
                >
                    {secondary.label}
                </a>
            {/if}
            <ActionButton
                href={cta.href}
                variant={cta.variant}
                effect={cta.effect ?? 'none'}
                size="sm"
                class="rounded-full"
            >
                {cta.label}
                {#if !cta.effect || cta.effect === 'none'}
                    <span aria-hidden="true" class="max-[22.5rem]:hidden">
                        →
                    </span>
                {/if}
            </ActionButton>
        </div>
    </div>
</header>
