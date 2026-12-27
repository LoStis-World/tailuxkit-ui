<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = { label: string; href: string };

    export type HeaderLayersPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderLayersProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        links?: HeaderLink[];
        secondaryLinks?: HeaderLink[];
        note?: string;
        cta?: ActionLink;
        menuLabel?: string;
        position?: HeaderLayersPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { dialogMenu } from '@/lib/dialog-menu.js';
    import { ActionButton } from '@/components/action-button';

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        links = [
            { label: 'Collection', href: '#' },
            { label: 'Made to order', href: '#' },
            { label: 'Workshop', href: '#' },
            { label: 'Care and repair', href: '#' },
        ],
        secondaryLinks = [
            { label: 'Contact', href: '#' },
            { label: 'Newsletter', href: '#' },
            { label: 'Instagram', href: '#' },
        ],
        note = 'The workshop is open to visitors every Friday from noon to six.',
        cta = { label: 'Book a visit', href: '#' },
        menuLabel = 'Menu',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderLayersProps = $props();

    const uid = $props.id();
    const menuId = `${uid}-menu`;

    const barClass =
        'mx-auto flex h-16 w-full max-w-6xl shrink-0 items-center justify-between gap-4 px-4 sm:px-6';
    const buttonClass =
        'flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50';
    const layerClass =
        'before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-[calc(100%-1px)] before:bg-[var(--layer-1,var(--primary))] after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:-z-10 after:h-[calc(100%-1px)] after:bg-[var(--layer-2,color-mix(in_oklab,var(--primary)_45%,var(--background)))]';
    const layerMotionClass =
        'motion-safe:before:transition-[translate] motion-safe:before:duration-700 motion-safe:before:ease-[var(--ease-swift,cubic-bezier(0.76,0,0.24,1))] motion-safe:not-open:before:-translate-y-full motion-safe:not-open:before:delay-200 motion-safe:starting:open:before:-translate-y-full motion-safe:after:transition-[translate] motion-safe:after:delay-100 motion-safe:after:duration-700 motion-safe:after:ease-[var(--ease-swift,cubic-bezier(0.76,0,0.24,1))] motion-safe:not-open:after:-translate-y-full motion-safe:starting:open:after:-translate-y-full';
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
    data-tlxk="header-layers"
    data-position={position}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 border-b bg-background/80 backdrop-blur-sm data-[position=fixed]:fixed data-[position=static]:relative',
        className,
    )}
>
    <div class={barClass}>
        <a href="/" class="text-base font-semibold">{@render logo()}</a>
        <div class="flex items-center gap-3">
            {@render actions?.()}
            <button
                type="button"
                commandfor={menuId}
                command="show-modal"
                aria-haspopup="dialog"
                class={buttonClass}
            >
                {menuLabel}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    class="size-4"
                >
                    <path
                        d="M4 9h16M4 15h16"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                    />
                </svg>
            </button>
        </div>
    </div>

    <dialog
        id={menuId}
        aria-label={menuLabel}
        class={cn(
            'group/layers fixed inset-x-0 top-0 isolate m-0 h-fit max-h-none w-full max-w-none overflow-visible bg-transparent p-0 text-foreground backdrop:bg-black/40',
            'motion-safe:transition-[overlay,display] motion-safe:transition-discrete motion-safe:duration-900 motion-safe:backdrop:transition-opacity motion-safe:backdrop:duration-700 motion-safe:not-open:backdrop:opacity-0 motion-safe:starting:open:backdrop:opacity-0',
            'motion-reduce:transition-[opacity,overlay,display] motion-reduce:transition-discrete motion-reduce:duration-200 motion-reduce:not-open:opacity-0 motion-reduce:starting:open:opacity-0',
            layerClass,
            layerMotionClass,
        )}
    >
        <div
            data-tlxk="header-layers-panel"
            class="flex max-h-dvh flex-col overflow-y-auto overscroll-contain bg-background motion-safe:transition-[translate] motion-safe:delay-200 motion-safe:duration-700 motion-safe:ease-[var(--ease-swift,cubic-bezier(0.76,0,0.24,1))] motion-safe:group-not-open/layers:-translate-y-full motion-safe:group-not-open/layers:delay-0 motion-safe:starting:-translate-y-full"
        >
            <div class={barClass}>
                <a href="/" class="text-base font-semibold">{@render logo()}</a>
                <button
                    type="button"
                    commandfor={menuId}
                    command="close"
                    class={buttonClass}
                >
                    Close
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                        class="size-4"
                    >
                        <path
                            d="M6 6l12 12M18 6L6 18"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                        />
                    </svg>
                </button>
            </div>

            <nav
                aria-label="Primary"
                class="mx-auto grid w-full max-w-6xl gap-12 px-4 pt-8 pb-12 sm:px-6 md:grid-cols-[minmax(0,1fr)_16rem] md:pt-14 md:pb-16"
            >
                <ul role="list" class="flex flex-col gap-1">
                    {#each links as link, i (link.href + link.label)}
                        <li
                            style:--i={i}
                            class="motion-safe:transition-[translate,opacity] motion-safe:delay-[calc(var(--i)*60ms+500ms)] motion-safe:duration-500 motion-safe:ease-out motion-safe:starting:-translate-y-4 motion-safe:starting:opacity-0"
                        >
                            <a
                                href={link.href}
                                class="inline-block rounded-md py-1 font-heading text-[clamp(2rem,1.4rem+2.6vw,3.75rem)]/[1.1] font-semibold tracking-tight transition-colors outline-none hover:text-muted-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                {link.label}
                            </a>
                        </li>
                    {/each}
                </ul>

                <div class="flex flex-col items-start gap-6 md:pt-3">
                    {#if note}
                        <p class="text-sm text-pretty text-muted-foreground">
                            {note}
                        </p>
                    {/if}
                    <ActionButton
                        href={cta.href}
                        variant={cta.variant}
                        effect={cta.effect ?? 'none'}
                    >
                        {cta.label}
                    </ActionButton>
                    {#if secondaryLinks.length}
                        <ul
                            role="list"
                            class="flex flex-wrap gap-x-5 gap-y-1 text-sm md:flex-col"
                        >
                            {#each secondaryLinks as link (link.href + link.label)}
                                <li>
                                    <a
                                        href={link.href}
                                        class="inline-block rounded-sm py-1 text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    {/if}
                </div>
            </nav>
        </div>
    </dialog>
</header>
