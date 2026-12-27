<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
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
        position?: HeaderPillsPosition;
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
        <a href="/" class={cn('text-lg font-semibold', pill)}>
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        <nav
            aria-label="Primary"
            data-tlxk="header-pills-nav"
            class="hidden items-center gap-1 rounded-full border bg-muted p-1 text-sm font-medium md:flex"
        >
            {#each links as link (link.href + link.label)}
                <a
                    href={link.href}
                    aria-current={link.href === current ? 'page' : undefined}
                    class={cn(
                        'px-4 py-2 text-muted-foreground transition-colors hover:bg-background/60 hover:text-foreground aria-[current=page]:bg-background aria-[current=page]:text-foreground aria-[current=page]:shadow-sm',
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
                    href={cta.href}
                    variant={cta.variant}
                    effect={cta.effect ?? 'none'}
                    class={cn(
                        'h-10 gap-2',
                        cta.effect && cta.effect !== 'none'
                            ? 'px-4'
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
                class="group/menu motion-safe:details-content:transition-[content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(150ms*var(--motion-tempo,1))] md:hidden"
            >
                <summary
                    class="grid size-10 list-none place-items-center rounded-full border bg-muted outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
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
                    class="absolute inset-x-4 top-full flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain gap-1 rounded-[calc(var(--radius)*2)] border bg-background p-2 text-sm font-medium shadow-lg group-not-open/menu:-translate-y-1 group-not-open/menu:opacity-0 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-safe:group-open/menu:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:group-open/menu:starting:-translate-y-1 motion-safe:group-open/menu:starting:opacity-0"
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
                        class={cn('mt-1 h-10 w-full', pill)}
                    >
                        {cta.label}
                    </ActionButton>
                </nav>
            </details>
        </div>
    </div>
</header>
