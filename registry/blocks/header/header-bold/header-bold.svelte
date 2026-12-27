<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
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
        cta?: ActionLink;
        position?: HeaderBoldPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';

    const defaultLinks: HeaderLink[] = [
        { label: 'Product', href: '#' },
        { label: 'Features', href: '#' },
        { label: 'Pricing', href: '#' },
        { label: 'About', href: '#' },
    ];

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        links = defaultLinks,
        cta = { label: 'Get started', href: '#' },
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
        <a href="/" class="text-lg font-bold tracking-tight">
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        <nav
            aria-label="Primary"
            class="hidden items-center gap-6 text-sm font-semibold md:flex"
        >
            {#each links as link (link.href + link.label)}
                <a
                    href={link.href}
                    class="text-background/70 transition-colors hover:text-background"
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
                class="group/menu motion-safe:details-content:transition-[content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(150ms*var(--motion-tempo,1))] md:hidden"
            >
                <summary
                    class="grid size-9 list-none place-items-center rounded-md border border-background/30 [&::-webkit-details-marker]:hidden"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        class="size-5"
                    >
                        <path
                            d="M4 6h16M4 12h16M4 18h16"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                        />
                    </svg>
                    <span class="sr-only">Toggle menu</span>
                </summary>

                <nav
                    aria-label="Primary"
                    class="absolute inset-x-0 top-full flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain gap-1 bg-foreground px-4 pt-2 pb-4 text-sm font-semibold shadow-lg sm:px-6 group-not-open/menu:-translate-y-1 group-not-open/menu:opacity-0 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-safe:group-open/menu:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:group-open/menu:starting:-translate-y-1 motion-safe:group-open/menu:starting:opacity-0"
                >
                    {#each links as link (link.href + link.label)}
                        <a
                            href={link.href}
                            class="rounded-md px-2 py-2 text-background/70 hover:bg-background/10 hover:text-background"
                        >
                            {link.label}
                        </a>
                    {/each}

                    <ActionButton
                        href={cta.href}
                        variant={cta.variant}
                        effect="none"
                        class={cn(
                            'mt-2 w-full',
                            !cta.variant &&
                                'bg-background text-foreground hover:bg-background/90',
                        )}
                    >
                        {cta.label}
                    </ActionButton>
                </nav>
            </details>
        </div>
    </div>
</header>
