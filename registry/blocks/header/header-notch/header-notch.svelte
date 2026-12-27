<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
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
        position?: HeaderNotchPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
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
    <div
        class="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-2xl bg-muted ps-5 pe-3 [anchor-scope:--header-notch]"
    >
        <a href="/" class={cn('text-lg font-semibold', pill)}>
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
                    aria-current={link.href === current ? 'page' : undefined}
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
                    href={cta.href}
                    variant={cta.variant}
                    effect={cta.effect ?? 'none'}
                    class={cn(
                        'h-10 rounded-xl px-4',
                        cta.variant === 'link' && 'text-current',
                    )}
                >
                    {cta.label}
                </ActionButton>
            </div>

            <details
                class="group/menu motion-safe:details-content:transition-[content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(150ms*var(--motion-tempo,1))] md:hidden"
            >
                <summary
                    class="grid size-10 list-none place-items-center rounded-xl bg-background outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        class="size-4"
                    >
                        <path
                            d="M4 7h16M4 12h16M4 17h16"
                            stroke="currentColor"
                            stroke-width="1.5"
                            stroke-linecap="round"
                        />
                    </svg>
                    <span class="sr-only">Toggle menu</span>
                </summary>

                <nav
                    aria-label="Primary"
                    class="absolute inset-x-0 top-full mt-2 flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain gap-1 rounded-[calc(var(--radius)*2)] border bg-background p-2 text-sm font-medium shadow-lg group-not-open/menu:-translate-y-1 group-not-open/menu:opacity-0 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-safe:group-open/menu:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:group-open/menu:starting:-translate-y-1 motion-safe:group-open/menu:starting:opacity-0"
                >
                    {#each links as link (link.href + link.label)}
                        <a
                            href={link.href}
                            aria-current={link.href === current
                                ? 'page'
                                : undefined}
                            class={cn(
                                'px-4 py-2.5 text-muted-foreground hover:bg-muted hover:text-foreground aria-[current=page]:bg-muted aria-[current=page]:text-foreground',
                                pill,
                            )}
                        >
                            {link.label}
                        </a>
                    {/each}
                    <ActionButton
                        href={cta.href}
                        variant={cta.variant}
                        effect="none"
                        class={cn(
                            'mt-1 h-10 w-full',
                            cta.variant === 'link' && 'text-current',
                            pill,
                        )}
                    >
                        {cta.label}
                    </ActionButton>
                </nav>
            </details>
        </div>
    </div>
</header>
