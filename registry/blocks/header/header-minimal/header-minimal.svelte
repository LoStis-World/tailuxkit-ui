<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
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
        cta?: ActionLink;
        position?: HeaderMinimalPosition;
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
        <a href="/" class="text-lg font-semibold">
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        <nav
            aria-label="Primary"
            class="hidden items-center gap-6 text-sm font-medium md:flex"
        >
            {#each links as link (link.href + link.label)}
                <a
                    href={link.href}
                    class="text-muted-foreground transition-colors hover:text-foreground"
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
                class="group/menu motion-safe:details-content:transition-[content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(150ms*var(--motion-tempo,1))] md:hidden"
            >
                <summary
                    class="grid size-9 list-none place-items-center rounded-md border [&::-webkit-details-marker]:hidden"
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
                    class="absolute inset-x-0 top-full flex max-h-[calc(100dvh-7rem)] flex-col overflow-y-auto overscroll-contain gap-1 border-b bg-background px-4 pt-2 pb-4 text-sm font-medium shadow-lg sm:px-6 group-not-open/menu:-translate-y-1 group-not-open/menu:opacity-0 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-safe:group-open/menu:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:group-open/menu:starting:-translate-y-1 motion-safe:group-open/menu:starting:opacity-0"
                >
                    {#each links as link (link.href + link.label)}
                        <a
                            href={link.href}
                            class="rounded-md px-2 py-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                            {link.label}
                        </a>
                    {/each}

                    <ActionButton
                        href={cta.href}
                        variant={cta.variant}
                        effect="none"
                        class="mt-2 w-full"
                    >
                        {cta.label}
                    </ActionButton>
                </nav>
            </details>
        </div>
    </div>
</header>
