<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderBottomIcon = 'home' | 'grid' | 'search' | 'tag' | 'user';

    export type HeaderBottomLink = {
        label: string;
        href: string;
        icon: HeaderBottomIcon;
        current?: boolean;
    };

    export type HeaderBottomPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderBottomProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        links?: HeaderBottomLink[];
        cta?: ActionLink | null;
        label?: string;
        position?: HeaderBottomPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';

    const icons: Record<HeaderBottomIcon, string> = {
        home: 'M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z',
        grid: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
        search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4',
        tag: 'M3 12V4h8l9 9-8 8zM7.5 7.5h.01',
        user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
    };

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        links = [
            { label: 'Home', href: '#', icon: 'home', current: true },
            { label: 'Shop', href: '#', icon: 'grid' },
            { label: 'Search', href: '#', icon: 'search' },
            { label: 'Offers', href: '#', icon: 'tag' },
            { label: 'Account', href: '#', icon: 'user' },
        ],
        cta = { label: 'Sign in', href: '#' },
        label = 'Primary',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderBottomProps = $props();
</script>

<header
    bind:this={ref}
    data-tlxk="header-bottom"
    data-position={position}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'bg-background',
        className,
    )}
>
    <div
        class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 border-b px-4 sm:px-6 max-md:justify-center"
    >
        <a
            href="/"
            class="rounded-md font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        <nav
            aria-label={label}
            class="fixed inset-x-0 bottom-0 border-t bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:static md:border-0 md:bg-transparent md:pb-0 md:backdrop-blur-none"
        >
            <ul
                role="list"
                class="mx-auto grid max-w-md grid-cols-(--cols) md:flex md:max-w-none md:items-center md:gap-7"
                style:--cols="repeat({links.length},minmax(0,1fr))"
            >
                {#each links as link (link.href + link.label)}
                    <li>
                        <a
                            href={link.href}
                            aria-current={link.current ? 'page' : undefined}
                            class="group/tab flex flex-col items-center gap-1 rounded-md py-2 text-xs font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-[current=page]:text-[var(--primary-text,var(--primary))] md:flex-row md:py-1 md:text-sm"
                        >
                            <span
                                class="grid h-8 w-14 place-items-center rounded-full transition-colors group-hover/tab:bg-foreground/5 group-aria-[current=page]/tab:bg-[color-mix(in_oklab,var(--primary-text,var(--primary))_14%,transparent)] md:hidden"
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    aria-hidden="true"
                                    class="size-5.5"
                                >
                                    <path d={icons[link.icon]} />
                                </svg>
                            </span>
                            {link.label}
                        </a>
                    </li>
                {/each}
            </ul>
        </nav>

        <div
            class="flex items-center gap-3 max-md:absolute max-md:inset-y-0 max-md:right-4"
        >
            {@render actions?.()}
            {#if cta}
                <ActionButton
                    href={cta.href}
                    variant={cta.variant ?? 'outline'}
                    effect={cta.effect ?? 'none'}
                    class="max-md:hidden"
                >
                    {cta.label}
                </ActionButton>
            {/if}
        </div>
    </div>
</header>
