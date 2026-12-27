<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = { label: string; href: string };

    export type HeaderCurvePosition = 'sticky' | 'fixed' | 'static';

    export type HeaderCurveProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        links?: HeaderLink[];
        cta?: ActionLink;
        menuLabel?: string;
        position?: HeaderCurvePosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { dialogMenu } from '@/lib/dialog-menu.js';
    import { ActionButton } from '@/components/action-button';

    const defaultLinks: HeaderLink[] = [
        { label: 'Work', href: '#' },
        { label: 'Services', href: '#' },
        { label: 'Studio', href: '#' },
        { label: 'Journal', href: '#' },
        { label: 'Contact', href: '#' },
    ];

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        links = defaultLinks,
        cta = { label: 'Start a project', href: '#' },
        menuLabel = 'Menu',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderCurveProps = $props();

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
    data-tlxk="header-curve"
    data-position={position}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 data-[position=fixed]:fixed data-[position=static]:relative',
        'bg-background/80 backdrop-blur-sm',
        className,
    )}
>
    <div
        class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
    >
        <a href="/" class="text-base font-semibold">{@render logo()}</a>

        <div class="flex items-center gap-3">
            {@render actions?.()}
            <ActionButton
                href={cta.href}
                variant={cta.variant}
                effect={cta.effect ?? 'none'}
                size="sm"
                class="max-sm:hidden"
            >
                {cta.label}
            </ActionButton>
            <button
                type="button"
                commandfor={menuId}
                command="show-modal"
                aria-haspopup="dialog"
                class="grid size-10 place-items-center rounded-full border transition-colors hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    class="size-5"
                >
                    <path
                        d="M4 8h16M4 16h16"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                    />
                </svg>
                <span class="sr-only">Open {menuLabel.toLowerCase()}</span>
            </button>
        </div>
    </div>

    <dialog
        id={menuId}
        aria-label={menuLabel}
        class="group/curve fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-visible bg-foreground p-0 text-background backdrop:bg-transparent after:pointer-events-none after:absolute after:inset-x-[-20%] after:top-[calc(100%-1px)] after:h-0 after:rounded-[0_0_50%_50%/0_0_100%_100%] after:bg-foreground [--curve:clamp(6rem,22vw,16rem)] motion-safe:transition-[translate,overlay,display] motion-safe:transition-discrete motion-safe:duration-700 motion-safe:ease-[var(--ease-swift,cubic-bezier(0.76,0,0.24,1))] motion-safe:not-open:-translate-y-[calc(100%+var(--curve))] motion-safe:not-open:after:h-(--curve) motion-safe:starting:open:-translate-y-[calc(100%+var(--curve))] motion-safe:starting:open:after:h-(--curve) motion-safe:after:transition-[height] motion-safe:after:duration-700 motion-safe:open:after:ease-[var(--ease-emphasized-in,cubic-bezier(0.7,0,0.84,0))] motion-safe:not-open:after:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-[opacity,overlay,display] motion-reduce:transition-discrete motion-reduce:duration-200 motion-reduce:not-open:opacity-0 motion-reduce:starting:open:opacity-0"
    >
        <div class="flex h-full flex-col overflow-y-auto overscroll-contain">
            <div
                class="mx-auto flex h-16 w-full max-w-6xl shrink-0 items-center justify-between gap-4 px-4 sm:px-6"
            >
                <a href="/" class="text-base font-semibold">{@render logo()}</a>
                <button
                    type="button"
                    commandfor={menuId}
                    command="close"
                    class="grid size-10 place-items-center rounded-full border border-background/30 transition-colors hover:bg-background/10 focus-visible:ring-[3px] focus-visible:ring-background/60 focus-visible:outline-none"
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
                    <span class="sr-only">Close {menuLabel.toLowerCase()}</span>
                </button>
            </div>

            <nav
                aria-label="Primary"
                class="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-10 sm:px-6"
            >
                <ul role="list" class="flex flex-col">
                    {#each links as link, i (link.href + link.label)}
                        <li
                            style:--i={i}
                            class="border-b border-background/15 motion-safe:transition-[translate,opacity] motion-safe:delay-[calc(var(--i)*60ms+350ms)] motion-safe:duration-500 motion-safe:ease-out motion-safe:starting:translate-y-6 motion-safe:starting:opacity-0 motion-safe:group-not-open/curve:opacity-0 motion-safe:group-not-open/curve:delay-0 motion-safe:group-not-open/curve:duration-200"
                        >
                            <a
                                href={link.href}
                                class="group/link flex items-baseline justify-between gap-4 py-3 font-heading text-[clamp(2rem,1.2rem+4vw,4.5rem)]/[1.05] font-semibold tracking-tight outline-none focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-8"
                            >
                                <span
                                    class="transition-transform duration-300 group-hover/link:translate-x-2 motion-reduce:transition-none"
                                >
                                    {link.label}
                                </span>
                                <span
                                    aria-hidden="true"
                                    class="text-sm font-normal tracking-normal tabular-nums opacity-70"
                                >
                                    {String(i + 1).padStart(2, '0')}
                                </span>
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>

            <div class="mx-auto w-full max-w-6xl shrink-0 px-4 pb-8 sm:px-6">
                <ActionButton
                    href={cta.href}
                    variant={cta.variant ?? 'secondary'}
                    effect={cta.effect ?? 'none'}
                    size="lg"
                    class={cn(
                        'w-full sm:w-auto',
                        cta.variant === 'link' && 'text-current',
                    )}
                >
                    {cta.label}
                </ActionButton>
            </div>
        </div>
    </dialog>
</header>
