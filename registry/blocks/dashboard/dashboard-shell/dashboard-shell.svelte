<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type DashboardShellItem = {
        label: string;
        href: string;
        icon?: string;
        count?: number;
        current?: boolean;
    };

    export type DashboardShellGroup = {
        label?: string;
        items: DashboardShellItem[];
    };

    export type DashboardShellLook =
        'inset' | 'floating' | 'rail' | 'joined' | 'line';

    export type DashboardShellProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        look?: DashboardShellLook;
        brand?: { name: string; href: string };
        logo?: Snippet;
        groups?: DashboardShellGroup[];
        icon?: Snippet<[DashboardShellItem]>;
        account?: { name: string; detail?: string; href: string } | null;
        title?: string;
        actions?: Snippet;
        open?: boolean;
        navLabel?: string;
        toggleLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import * as Sidebar from '@/components/ui/sidebar';
    import { Heading } from '@/components/heading';
    import { SkipLink } from '@/components/skip-link';
    import DashboardShellSidebar from './dashboard-shell-sidebar.svelte';

    let {
        ref = $bindable(null),
        look = 'inset',
        brand = { name: 'Larkwood Library', href: '#' },
        logo,
        groups = [
            {
                items: [
                    {
                        label: 'Overview',
                        href: '#',
                        icon: 'M4 5h7v6H4zM13 5h7v3h-7zM13 11h7v8h-7zM4 14h7v5H4z',
                        current: true,
                    },
                    {
                        label: 'Loans',
                        href: '#',
                        icon: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11',
                        count: 38,
                    },
                    {
                        label: 'Reservations',
                        href: '#',
                        icon: 'M7 4h10v16l-5-4-5 4z',
                        count: 93,
                    },
                    {
                        label: 'Readers',
                        href: '#',
                        icon: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 6M18 14.5a6 6 0 0 1 3 5.5',
                    },
                ],
            },
            {
                label: 'House',
                items: [
                    {
                        label: 'Events',
                        href: '#',
                        icon: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4',
                    },
                    {
                        label: 'Opening hours',
                        href: '#',
                        icon: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 8v4l3 2',
                    },
                ],
            },
        ],
        icon,
        account = { name: 'Lea Winter', detail: 'Librarian', href: '#' },
        title = 'Good morning, Lea',
        actions,
        open = $bindable(look !== 'rail'),
        navLabel = 'Main',
        toggleLabel = 'Show or hide the sidebar',
        style,
        class: className,
        children,
        ...restProps
    }: DashboardShellProps = $props();

    const uid = $props.id();
</script>

<Sidebar.Provider
    bind:ref
    bind:open
    data-tlxk="dashboard-shell"
    data-look={look}
    {...restProps}
    style={look === 'joined' || look === 'rail'
        ? `--sidebar-width-icon: 4.25rem; ${style ?? ''}`
        : style}
    class={cn(
        'group/shell text-foreground data-[look=joined]:bg-sidebar',
        className,
    )}
>
    <SkipLink target="{uid}-main" />
    <DashboardShellSidebar
        {look}
        {brand}
        {logo}
        {groups}
        {icon}
        {account}
        {navLabel}
    />

    <Sidebar.Inset
        id="{uid}-main"
        class="min-w-0 md:group-data-[look=inset]/shell:border md:group-data-[look=joined]/shell:my-2 md:group-data-[look=joined]/shell:me-2 md:group-data-[look=joined]/shell:rounded-2xl"
    >
        <header
            class="sticky top-0 z-20 flex min-h-16 items-center gap-3 border-b bg-background md:group-data-[look=inset]/shell:rounded-t-xl md:group-data-[look=joined]/shell:rounded-t-2xl px-4 py-2 sm:px-6"
        >
            <Sidebar.Trigger aria-label={toggleLabel} class="-ms-1.5" />
            <Heading as="h1" class="me-auto mb-0 truncate text-lg">
                {title}
            </Heading>
            {#if actions}
                {@render actions()}
            {:else}
                <Button href="#" size="sm">New loan</Button>
            {/if}
        </header>
        {#if children}
            {@render children()}
        {:else}
            <div
                aria-hidden="true"
                class="grid gap-4 p-4 *:h-36 *:rounded-2xl *:bg-foreground/6 sm:grid-cols-3 sm:p-6 sm:*:last:col-span-3 sm:*:last:h-80"
            >
                <div></div>
                <div></div>
                <div></div>
                <div></div>
            </div>
        {/if}
    </Sidebar.Inset>
</Sidebar.Provider>
