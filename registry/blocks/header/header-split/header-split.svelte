<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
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
        position?: HeaderSplitPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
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
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderSplitProps = $props();

    const link =
        'rounded-full px-3 py-2 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50';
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
            class="group/menu motion-safe:details-content:transition-[content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(150ms*var(--motion-tempo,1))] md:hidden"
        >
            <summary
                class="grid size-10 list-none place-items-center rounded-full border outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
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
                {#each links as item (item.href + item.label)}
                    <a
                        href={item.href}
                        class="rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                        {item.label}
                    </a>
                {/each}
                {#if secondary}
                    <a
                        href={secondary.href}
                        class="rounded-lg px-3 py-2.5 text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                        {secondary.label}
                    </a>
                {/if}
            </nav>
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
                class="rounded-full px-4"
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
