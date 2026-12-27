<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = { label: string; href: string };

    export type HeaderDrawerSide = 'left' | 'right';

    export type HeaderDrawerPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderDrawerProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        links?: HeaderLink[];
        secondaryLinks?: HeaderLink[];
        note?: string;
        menuLabel?: string;
        side?: HeaderDrawerSide;
        position?: HeaderDrawerPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { dialogMenu } from '@/lib/dialog-menu.js';

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        links = [
            { label: 'Rooms', href: '#' },
            { label: 'Dining', href: '#' },
            { label: 'Spa', href: '#' },
            { label: 'Events', href: '#' },
            { label: 'Journal', href: '#' },
            { label: 'Gift cards', href: '#' },
        ],
        secondaryLinks = [
            { label: 'Contact', href: '#' },
            { label: 'Newsletter', href: '#' },
            { label: 'Instagram', href: '#' },
        ],
        note = 'Open every day from 7 am to 11 pm.',
        menuLabel = 'Menu',
        side = 'left',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderDrawerProps = $props();

    const uid = $props.id();
    const menuId = `${uid}-menu`;
</script>

{#snippet logo()}
    {#if brand}
        {@render brand()}
    {:else}
        {name}
    {/if}
{/snippet}

<header
    bind:this={ref}
    {@attach dialogMenu}
    data-tlxk="header-drawer"
    data-position={position}
    data-side={side}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'group/drawer bg-background/80 backdrop-blur-sm',
        className,
    )}
>
    <div
        class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 group-data-[side=right]/drawer:flex-row-reverse sm:px-6"
    >
        <div
            class="flex items-center gap-2 group-data-[side=right]/drawer:flex-row-reverse"
        >
            <button
                type="button"
                commandfor={menuId}
                command="show-modal"
                aria-haspopup="dialog"
                class="-ml-2 flex h-10 items-center gap-2 rounded-full px-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none group-data-[side=right]/drawer:-mr-2 group-data-[side=right]/drawer:ml-0"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    class="size-5"
                >
                    <path
                        d="M4 8h16M4 16h10"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                    />
                </svg>
                {menuLabel}
            </button>
            {@render actions?.()}
        </div>
        <a href="/" class="font-heading text-xl">{@render logo()}</a>
    </div>

    <dialog
        id={menuId}
        aria-label={menuLabel}
        class="group/panel fixed inset-y-0 right-auto left-0 m-0 h-dvh max-h-none w-[min(24rem,88vw)] max-w-none bg-background p-0 text-foreground shadow-2xl group-data-[side=right]/drawer:right-0 group-data-[side=right]/drawer:left-auto backdrop:bg-black/40 motion-safe:transition-[translate,overlay,display] motion-safe:transition-discrete motion-safe:duration-500 motion-safe:ease-[var(--ease-snap,cubic-bezier(0.22,1,0.36,1))] motion-safe:not-open:-translate-x-full motion-safe:starting:open:-translate-x-full motion-safe:group-data-[side=right]/drawer:not-open:translate-x-full motion-safe:group-data-[side=right]/drawer:starting:open:translate-x-full motion-reduce:transition-[opacity,overlay,display] motion-reduce:transition-discrete motion-reduce:duration-200 motion-reduce:not-open:opacity-0 motion-reduce:starting:open:opacity-0 not-open:backdrop:opacity-0 starting:open:backdrop:opacity-0 backdrop:transition-[opacity,overlay,display] backdrop:transition-discrete backdrop:duration-500"
    >
        <div
            class="flex h-full flex-col overflow-y-auto overscroll-contain px-6 pb-6 sm:px-8"
        >
            <div
                class="flex h-16 shrink-0 items-center justify-between group-data-[side=right]/drawer:flex-row-reverse"
            >
                <button
                    type="button"
                    commandfor={menuId}
                    command="close"
                    class="-ml-2 flex h-10 items-center gap-2 rounded-full px-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none group-data-[side=right]/drawer:-mr-2 group-data-[side=right]/drawer:ml-0"
                >
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        class="size-5"
                    >
                        <path
                            d="M6 6l12 12M18 6L6 18"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                        />
                    </svg>
                    Close
                </button>
                <a href="/" class="font-heading text-xl">{@render logo()}</a>
            </div>

            <nav aria-label="Primary" class="flex-1 py-10">
                <ul role="list" class="flex flex-col gap-1">
                    {#each links as link, i (link.href + link.label)}
                        <li
                            style:--i={i}
                            class="motion-safe:transition-[translate,opacity] motion-safe:delay-[calc(var(--i)*50ms+150ms)] motion-safe:duration-500 motion-safe:ease-out motion-safe:starting:-translate-x-3 motion-safe:starting:opacity-0 motion-safe:group-not-open/panel:opacity-0 motion-safe:group-not-open/panel:delay-0 motion-safe:group-not-open/panel:duration-150"
                        >
                            <a
                                href={link.href}
                                class="inline-block rounded-sm py-1 font-heading text-[clamp(1.75rem,1.4rem+1.2vw,2.25rem)]/tight text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                            >
                                {link.label}
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>

            <div class="flex shrink-0 flex-col gap-4 border-t pt-6 text-sm">
                {#if note}
                    <p class="text-muted-foreground">{note}</p>
                {/if}
                {#if secondaryLinks.length > 0}
                    <ul role="list" class="flex flex-wrap gap-x-5 gap-y-1">
                        {#each secondaryLinks as link (link.href + link.label)}
                            <li>
                                <a
                                    href={link.href}
                                    class="inline-block rounded-sm py-1 underline-offset-4 hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                                >
                                    {link.label}
                                </a>
                            </li>
                        {/each}
                    </ul>
                {/if}
            </div>
        </div>
    </dialog>
</header>
