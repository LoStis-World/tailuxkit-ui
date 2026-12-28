<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderMegaLink = {
        label: string;
        description?: string;
        href: string;
    };

    export type HeaderMegaFeature = {
        label: string;
        description?: string;
        href: string;
        image?: string;
    };

    export type HeaderMegaItem = {
        label: string;
        href?: string;
        links?: HeaderMegaLink[];
        feature?: HeaderMegaFeature;
    };

    export type HeaderMegaPosition = 'sticky' | 'fixed' | 'static';

    export type HeaderMegaProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        items?: HeaderMegaItem[];
        cta?: ActionLink;
        menuLabel?: string;
        position?: HeaderMegaPosition;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';

    const defaultItems: HeaderMegaItem[] = [
        {
            label: 'Product',
            links: [
                {
                    label: 'Planner',
                    description: 'Every job on one board',
                    href: '#',
                },
                {
                    label: 'Quotes',
                    description: 'Signed on the phone',
                    href: '#',
                },
                {
                    label: 'Time sheets',
                    description: 'Hours without the spreadsheet',
                    href: '#',
                },
                {
                    label: 'Reports',
                    description: 'Ready every Friday',
                    href: '#',
                },
            ],
            feature: {
                label: 'New: route view',
                description: 'See the whole day on a map.',
                href: '#',
            },
        },
        {
            label: 'Solutions',
            links: [
                {
                    label: 'Painters',
                    description: 'Rooms, colors and quantities',
                    href: '#',
                },
                {
                    label: 'Electricians',
                    description: 'Checklists for every visit',
                    href: '#',
                },
                {
                    label: 'Gardeners',
                    description: 'Plans that follow the season',
                    href: '#',
                },
            ],
        },
        {
            label: 'Resources',
            links: [
                {
                    label: 'Guides',
                    description: 'Short reads for busy crews',
                    href: '#',
                },
                {
                    label: 'Help center',
                    description: 'Answers and how-tos',
                    href: '#',
                },
            ],
            feature: {
                label: 'The first week',
                description: 'What to set up on day one.',
                href: '#',
            },
        },
        { label: 'Pricing', href: '#' },
    ];

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        items = defaultItems,
        cta = { label: 'Get started', href: '#' },
        menuLabel = 'Menu',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderMegaProps = $props();

    const uid = $props.id();

    let active = $state<number | null>(null);
    let moving = $state(false);
    let pinned = false;
    let timer: ReturnType<typeof setTimeout> | undefined;

    function place(index: number) {
        const panel = document.getElementById(`${uid}-panel-${index}`);
        const trigger = document.getElementById(`${uid}-trigger-${index}`);
        const bar = panel?.offsetParent;

        if (!panel || !trigger || !bar) {
            return;
        }

        const { offsetWidth: width, offsetHeight: height } = panel;
        const start =
            trigger.getBoundingClientRect().left -
            bar.getBoundingClientRect().left -
            12;
        const x = Math.max(0, Math.min(start, bar.clientWidth - width));
        const style = panel.closest('nav')?.style;

        style?.setProperty('--mega-x', `${x}px`);
        style?.setProperty('--mega-w', `${width}px`);
        style?.setProperty('--mega-h', `${height}px`);
    }

    function show(index: number) {
        clearTimeout(timer);

        if (active === index) {
            return;
        }

        moving = active !== null;
        active = index;
        place(index);
    }

    function hide() {
        clearTimeout(timer);
        active = null;
        moving = false;
        pinned = false;
    }

    function toggle(index: number) {
        if (active === index && pinned) {
            hide();

            return;
        }

        show(index);
        pinned = true;
    }

    const menu: Attachment<HTMLElement> = (nav) => {
        const observer = new ResizeObserver(() => {
            if (active !== null) {
                place(active);
            }
        });
        const stops = [
            on(nav, 'pointerover', (event) => {
                if (event.pointerType !== 'mouse') {
                    return;
                }

                const item = (event.target as Element).closest<HTMLElement>(
                    '[data-index]',
                );

                clearTimeout(timer);

                if (!item) {
                    return;
                }

                const index = Number(item.dataset.index);

                timer = setTimeout(
                    () => (items[index]?.links?.length ? show(index) : hide()),
                    70,
                );
            }),
            on(nav, 'pointerleave', (event) => {
                clearTimeout(timer);

                if (event.pointerType === 'mouse' && !pinned) {
                    timer = setTimeout(hide, 220);
                }
            }),
            on(nav, 'focusout', ({ relatedTarget }) => {
                if (relatedTarget && !nav.contains(relatedTarget as Node)) {
                    hide();
                }
            }),
            on(document, 'pointerdown', ({ target }) => {
                if (active !== null && !nav.contains(target as Node)) {
                    hide();
                }
            }),
            on(document, 'keydown', ({ key }) => {
                if (key !== 'Escape' || active === null) {
                    return;
                }

                if (nav.contains(document.activeElement)) {
                    document
                        .getElementById(`${uid}-trigger-${active}`)
                        ?.focus();
                }

                hide();
            }),
        ];

        observer.observe(nav.parentElement ?? nav);

        return () => {
            clearTimeout(timer);
            observer.disconnect();
            stops.forEach((stop) => stop());
        };
    };
</script>

{#snippet chevron(className: string)}
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" class={className}>
        <path
            d="m6 9 6 6 6-6"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
        />
    </svg>
{/snippet}

<header
    bind:this={ref}
    data-tlxk="header-mega"
    data-position={position}
    {...restProps}
    class={cn(
        'sticky inset-x-0 top-0 z-40 border-b not-data-[position=static]:bg-background/80 not-data-[position=static]:before:absolute not-data-[position=static]:before:inset-0 not-data-[position=static]:before:-z-1 not-data-[position=static]:before:backdrop-blur-md data-[position=fixed]:fixed data-[position=static]:relative',
        className,
    )}
>
    <div
        class="relative mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6"
    >
        <a href="/" class="text-lg font-semibold">
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        <nav
            {@attach menu}
            aria-label="Primary"
            data-open={active !== null || undefined}
            data-moving={moving || undefined}
            class="group/mega hidden before:pointer-events-none before:absolute before:top-full before:left-0 before:mt-2 before:h-(--mega-h) before:w-(--mega-w) before:translate-x-(--mega-x) before:rounded-2xl before:bg-popover before:opacity-0 before:shadow-xl before:ring-1 before:ring-foreground/5 dark:before:ring-foreground/10 before:transition-opacity before:duration-[calc(150ms*var(--motion-tempo,1))] data-moving:before:duration-[calc(350ms*var(--motion-tempo,1))] data-moving:before:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] data-open:before:opacity-100 motion-safe:data-moving:before:transition-[opacity,width,height,translate] md:block"
        >
            <ul role="list" class="flex items-center gap-1 text-sm font-medium">
                {#each items as item, i (i)}
                    <li data-index={i}>
                        {#if item.links?.length}
                            <button
                                id="{uid}-trigger-{i}"
                                type="button"
                                aria-expanded={active === i}
                                aria-controls="{uid}-panel-{i}"
                                onclick={() => toggle(i)}
                                class="group/trigger flex h-9 items-center gap-1 rounded-full px-3 text-muted-foreground transition-colors outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-expanded:bg-foreground/5 aria-expanded:text-foreground"
                            >
                                {item.label}
                                {@render chevron(
                                    'size-3.5 group-aria-expanded/trigger:rotate-180 motion-safe:transition-[rotate] motion-safe:duration-[calc(250ms*var(--motion-tempo,1))]',
                                )}
                            </button>

                            <div
                                id="{uid}-panel-{i}"
                                data-active={active === i || undefined}
                                style:--side={active === null
                                    ? 0
                                    : Math.sign(i - active)}
                                class="group/panel pointer-events-none invisible absolute top-full left-0 mt-2 w-max max-w-full translate-x-(--mega-x) transition-[visibility] duration-[calc(150ms*var(--motion-tempo,1))] [clip-path:inset(0_calc(100%-var(--mega-w,100%))_calc(100%-var(--mega-h,100%))_0_round_1rem)] group-data-moving/mega:duration-[calc(350ms*var(--motion-tempo,1))] group-data-moving/mega:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] data-active:pointer-events-auto data-active:visible motion-safe:group-data-moving/mega:transition-[visibility,translate,clip-path]"
                            >
                                <div
                                    class="flex gap-4 p-3 opacity-0 transition-opacity duration-[calc(120ms*var(--motion-tempo,1))] group-data-active/panel:opacity-100 group-data-active/panel:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:translate-x-[calc(var(--side)*1.5rem)] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-safe:transition-[opacity,translate]"
                                >
                                    <ul
                                        role="list"
                                        data-columns={item.links.length > 3
                                            ? 2
                                            : undefined}
                                        class="grid content-start gap-1 data-[columns=2]:grid-cols-2"
                                    >
                                        {#each item.links as link (link.href + link.label)}
                                            <li>
                                                <a
                                                    href={link.href}
                                                    onclick={hide}
                                                    class="block w-54 rounded-xl p-3 text-popover-foreground transition-colors outline-none hover:bg-foreground/6 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                                >
                                                    {link.label}
                                                    {#if link.description}
                                                        <span
                                                            class="mt-0.5 block font-normal text-pretty text-muted-foreground"
                                                        >
                                                            {link.description}
                                                        </span>
                                                    {/if}
                                                </a>
                                            </li>
                                        {/each}
                                    </ul>

                                    {#if item.feature}
                                        <a
                                            href={item.feature.href}
                                            onclick={hide}
                                            class="flex w-52 flex-col rounded-xl bg-foreground/5 p-3 text-foreground transition-colors outline-none hover:bg-foreground/10 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                        >
                                            {#if item.feature.image}
                                                <img
                                                    src={item.feature.image}
                                                    alt=""
                                                    loading="lazy"
                                                    class="mb-3 aspect-video w-full rounded-lg object-cover"
                                                />
                                            {:else}
                                                <span
                                                    aria-hidden="true"
                                                    class="mb-3 block aspect-video w-full rounded-lg bg-foreground/10"
                                                ></span>
                                            {/if}
                                            {item.feature.label}
                                            {#if item.feature.description}
                                                <span
                                                    class="mt-0.5 font-normal text-pretty text-foreground/75"
                                                >
                                                    {item.feature.description}
                                                </span>
                                            {/if}
                                        </a>
                                    {/if}
                                </div>
                            </div>
                        {:else}
                            <a
                                href={item.href ?? '#'}
                                class="flex h-9 items-center rounded-full px-3 text-muted-foreground transition-colors outline-none hover:bg-foreground/5 hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                {item.label}
                            </a>
                        {/if}
                    </li>
                {/each}
            </ul>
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
                    <span class="sr-only">{menuLabel}</span>
                </summary>

                <nav
                    aria-label="Primary"
                    class="absolute inset-x-0 top-full flex max-h-[calc(100dvh-7rem)] flex-col gap-1 overflow-y-auto overscroll-contain border-b bg-background px-4 pt-2 pb-4 text-sm font-medium shadow-lg group-not-open/menu:-translate-y-1 group-not-open/menu:opacity-0 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-safe:group-open/menu:duration-[calc(250ms*var(--motion-tempo,1))] motion-safe:group-open/menu:starting:-translate-y-1 motion-safe:group-open/menu:starting:opacity-0 sm:px-6"
                >
                    {#each items as item, i (i)}
                        {#if item.links?.length}
                            <details name="{uid}-group" class="group/item">
                                <summary
                                    class="flex list-none items-center justify-between rounded-md px-2 py-2.5 hover:bg-muted [&::-webkit-details-marker]:hidden"
                                >
                                    {item.label}
                                    {@render chevron(
                                        'size-4 group-open/item:rotate-180 motion-safe:transition-[rotate]',
                                    )}
                                </summary>
                                <ul role="list" class="grid pb-2 pl-3">
                                    {#each item.links as link (link.href + link.label)}
                                        <li>
                                            <a
                                                href={link.href}
                                                class="block rounded-md px-2 py-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    {/each}
                                    {#if item.feature}
                                        <li>
                                            <a
                                                href={item.feature.href}
                                                class="block rounded-md px-2 py-2 text-muted-foreground hover:bg-muted hover:text-foreground"
                                            >
                                                {item.feature.label}
                                            </a>
                                        </li>
                                    {/if}
                                </ul>
                            </details>
                        {:else}
                            <a
                                href={item.href ?? '#'}
                                class="rounded-md px-2 py-2.5 hover:bg-muted"
                            >
                                {item.label}
                            </a>
                        {/if}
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
