<script lang="ts">
    import { getInitials } from '@/lib/get-initials.js';
    import { cn } from '@/lib/utils.js';
    import * as Avatar from '@/components/ui/avatar';
    import * as Sidebar from '@/components/ui/sidebar';
    import type { DashboardShellProps } from './dashboard-shell.svelte';

    let {
        look = 'inset',
        brand = { name: '', href: '/' },
        logo,
        groups = [],
        icon,
        account,
        navLabel,
    }: Pick<
        DashboardShellProps,
        'look' | 'brand' | 'logo' | 'groups' | 'icon' | 'account' | 'navLabel'
    > = $props();

    const variants = {
        inset: 'inset',
        floating: 'floating',
        rail: 'floating',
        joined: 'sidebar',
        line: 'sidebar',
    } as const;
    const markers = {
        inset: 'before:right-auto before:w-[anchor-size(--shell-item_width,0px)] before:rounded-lg before:bg-background before:shadow-sm before:shadow-black/5 dark:before:shadow-black/40',
        floating:
            'before:right-auto before:w-[anchor-size(--shell-item_width,0px)] before:rounded-lg before:bg-sidebar-accent',
        rail: 'before:right-auto before:w-[anchor-size(--shell-item_width,0px)] before:rounded-full before:bg-sidebar-accent',
        joined: 'before:right-auto before:w-[anchor-size(--shell-item_width,0px)] before:rounded-lg before:bg-background md:before:right-0 md:before:w-auto md:before:rounded-s-2xl md:before:rounded-e-none md:after:absolute md:after:top-[calc(anchor(--shell-item_top,0px)-1rem)] md:after:right-0 md:after:-z-1 md:after:hidden md:after:h-[calc(anchor-size(--shell-item_height,0px)+2rem)] md:after:w-4 md:after:bg-[radial-gradient(circle_at_0_0,transparent_calc(1rem-0.5px),var(--background)_1rem),radial-gradient(circle_at_0_100%,transparent_calc(1rem-0.5px),var(--background)_1rem)] md:after:bg-size-[1rem_1rem] md:after:bg-position-[right_top,right_bottom] md:after:bg-no-repeat md:supports-[anchor-scope:--a]:has-aria-[current=page]:after:block motion-safe:after:transition-[top] motion-safe:after:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:after:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]',
        line: 'before:right-0 before:left-0 before:w-auto before:border-s-3 before:border-primary before:bg-primary/10',
    };
    const wide = $derived(look === 'rail' || look === 'joined');
    const sidebar = Sidebar.useSidebar();
    const close = () => sidebar.setOpenMobile(false);
</script>

<Sidebar.Root
    variant={variants[look]}
    collapsible="icon"
    class={cn(
        look === 'joined' && 'border-none!',
        look === 'floating' && '[&_[data-slot=sidebar-inner]]:rounded-2xl',
        look === 'rail' &&
            'text-sidebar-foreground [--muted-foreground:color-mix(in_oklab,var(--sidebar-foreground)_75%,var(--sidebar))] [--sidebar-accent-foreground:var(--sidebar-foreground)] [--sidebar-accent:color-mix(in_oklab,var(--sidebar-foreground)_18%,var(--sidebar))] [--sidebar-foreground:var(--background)] [--sidebar:var(--foreground)] dark:[--sidebar-foreground:var(--foreground)] dark:[--sidebar:color-mix(in_oklab,var(--foreground)_12%,var(--background))] [&_[data-slot=sidebar-inner]]:rounded-[1.75rem] [&_[data-slot=sidebar-inner]]:ring-0',
    )}
>
    <Sidebar.Header>
        <Sidebar.Menu>
            <Sidebar.MenuItem>
                <Sidebar.MenuButton
                    size="lg"
                    class={cn(
                        'px-2 font-heading text-base font-semibold',
                        wide && 'group-data-[collapsible=icon]:mx-auto',
                    )}
                >
                    {#snippet child({ props })}
                        <a href={brand.href} {...props} onclick={close}>
                            {#if logo}
                                {@render logo()}
                            {:else}
                                <span
                                    aria-hidden="true"
                                    class="grid size-8 shrink-0 place-items-center rounded-lg bg-primary text-sm text-primary-foreground"
                                >
                                    {brand.name.charAt(0)}
                                </span>
                            {/if}
                            <span>{brand.name}</span>
                        </a>
                    {/snippet}
                </Sidebar.MenuButton>
            </Sidebar.MenuItem>
        </Sidebar.Menu>
    </Sidebar.Header>

    <nav aria-label={navLabel} class="contents">
        <Sidebar.Content
            class={cn(
                'relative isolate [anchor-scope:--shell-item] before:absolute before:top-[anchor(--shell-item_top,0px)] before:left-[anchor(--shell-item_left,0px)] before:-z-1 before:hidden before:h-[anchor-size(--shell-item_height,0px)] supports-[anchor-scope:--a]:has-aria-[current=page]:before:block motion-safe:before:transition-[top] motion-safe:before:duration-[calc(400ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]',
                markers[look],
            )}
        >
            {#each groups as group, g (g)}
                <Sidebar.Group>
                    {#if group.label}
                        <Sidebar.GroupLabel class="text-muted-foreground">
                            {group.label}
                        </Sidebar.GroupLabel>
                    {/if}
                    <Sidebar.GroupContent>
                        <Sidebar.Menu>
                            {#each group.items as item (item.label)}
                                <Sidebar.MenuItem>
                                    <Sidebar.MenuButton
                                        isActive={item.current}
                                        tooltipContent={item.label}
                                        class={cn(
                                            'data-[active=true]:[anchor-name:--shell-item] supports-[anchor-scope:--a]:data-[active=true]:bg-transparent',
                                            wide &&
                                                'group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:[&_svg]:size-5 group-data-[collapsible=icon]:[&>span]:sr-only',
                                            look === 'rail' &&
                                                'rounded-full group-data-[collapsible=icon]:size-12!',
                                            look === 'joined' &&
                                                'group-data-[collapsible=icon]:h-12! group-data-[collapsible=icon]:w-full!',
                                        )}
                                    >
                                        {#snippet child({ props })}
                                            <a
                                                href={item.href}
                                                aria-current={item.current
                                                    ? 'page'
                                                    : undefined}
                                                {...props}
                                                onclick={close}
                                            >
                                                {#if icon}
                                                    {@render icon(item)}
                                                {:else if item.icon}
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        stroke-width="1.75"
                                                        stroke-linecap="round"
                                                        stroke-linejoin="round"
                                                        aria-hidden="true"
                                                    >
                                                        <path d={item.icon} />
                                                    </svg>
                                                {/if}
                                                <span>{item.label}</span>
                                            </a>
                                        {/snippet}
                                    </Sidebar.MenuButton>
                                    {#if item.count !== undefined}
                                        <Sidebar.MenuBadge class="top-2!">
                                            {item.count}
                                        </Sidebar.MenuBadge>
                                    {/if}
                                </Sidebar.MenuItem>
                            {/each}
                        </Sidebar.Menu>
                    </Sidebar.GroupContent>
                </Sidebar.Group>
            {/each}
        </Sidebar.Content>
    </nav>

    {#if account}
        <Sidebar.Footer>
            <Sidebar.Menu>
                <Sidebar.MenuItem>
                    <Sidebar.MenuButton
                        size="lg"
                        class={cn(
                            'px-2',
                            wide && 'group-data-[collapsible=icon]:mx-auto',
                        )}
                    >
                        {#snippet child({ props })}
                            <a href={account.href} {...props} onclick={close}>
                                <Avatar.Root aria-hidden="true">
                                    <Avatar.Fallback
                                        class="bg-sidebar-foreground/15 text-xs font-medium text-sidebar-foreground"
                                    >
                                        {getInitials(account.name)}
                                    </Avatar.Fallback>
                                </Avatar.Root>
                                <span class="min-w-0">
                                    <span class="block truncate font-medium">
                                        {account.name}
                                    </span>
                                    {#if account.detail}
                                        <span
                                            class="block truncate text-muted-foreground"
                                        >
                                            {account.detail}
                                        </span>
                                    {/if}
                                </span>
                            </a>
                        {/snippet}
                    </Sidebar.MenuButton>
                </Sidebar.MenuItem>
            </Sidebar.Menu>
        </Sidebar.Footer>
    {/if}
</Sidebar.Root>
