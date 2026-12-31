<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { ActionLink } from '@/components/action-button';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderLink = {
        label: string;
        href: string;
        image?: PictureSource;
    };

    export type HeaderMorphPosition = 'top' | 'bottom' | 'corner';

    export type HeaderMorphProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        links?: HeaderLink[];
        cta?: ActionLink;
        blurb?: string;
        menuLabel?: string;
        closeLabel?: string;
        icon?: HamburgerIconMorph;
        position?: HeaderMorphPosition;
        images?: boolean;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { buttonVariants } from '@/components/ui/button';
    import { HamburgerBars } from '@/components/hamburger-icon';
    import { ActionButton } from '@/components/action-button';
    import { Picture } from '@/components/picture';

    const defaultLinks: HeaderLink[] = [
        { label: 'Work', href: '#' },
        { label: 'Services', href: '#' },
        { label: 'Studio', href: '#' },
        { label: 'Journal', href: '#' },
    ];

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        links = defaultLinks,
        cta = { label: 'Start a project', href: '#' },
        blurb = 'Tell us what you are building. We answer within one working day.',
        menuLabel = 'Menu',
        closeLabel = 'Close',
        icon = 'pair',
        position = 'top',
        images = false,
        class: className,
        ...restProps
    }: HeaderMorphProps = $props();

    const uid = $props.id();
    const menuId = `${uid}-menu`;

    const shades = [
        'bg-background/10',
        'bg-background/16',
        'bg-background/7',
        'bg-background/13',
    ];

    const measure: Attachment<HTMLElement> = (pill) => {
        const header = pill.closest<HTMLElement>('[data-tlxk="header-morph"]');
        const observer = new ResizeObserver(() =>
            header?.style.setProperty('--morph-w', `${pill.offsetWidth}px`),
        );
        observer.observe(pill);

        return () => {
            observer.disconnect();
            header?.style.removeProperty('--morph-w');
        };
    };

    const closeOnLink: Attachment<HTMLElement> = (node) =>
        on(node, 'click', (event) => {
            if ((event.target as Element).closest('a')) {
                node.hidePopover();
            }
        });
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
    data-tlxk="header-morph"
    data-position={position}
    data-images={images || undefined}
    {...restProps}
    class={cn(
        'group/morph [--morph-h:3rem] [--morph-w:16rem] data-[position=corner]:[--morph-w:7.5rem]',
        '[--morph-from:inset(0_calc(50%-var(--morph-w)/2)_calc(100%-var(--morph-h))_calc(50%-var(--morph-w)/2)_round_calc(var(--morph-h)/2))]',
        'data-[position=bottom]:[--morph-from:inset(calc(100%-var(--morph-h))_calc(50%-var(--morph-w)/2)_0_calc(50%-var(--morph-w)/2)_round_calc(var(--morph-h)/2))]',
        'data-[position=corner]:[--morph-from:inset(0_0_calc(100%-var(--morph-h))_calc(100%-var(--morph-w))_round_calc(var(--morph-h)/2))]',
        className,
    )}
>
    <a
        href="/"
        class="fixed top-4 left-4 z-40 hidden h-(--morph-h) items-center rounded-full px-2 font-semibold group-data-[position=corner]/morph:flex sm:left-6"
    >
        {@render logo()}
    </a>

    <div
        {@attach measure}
        class="fixed top-4 left-1/2 z-40 flex h-(--morph-h) w-max min-w-64 -translate-x-1/2 items-center justify-between gap-6 rounded-full bg-foreground pr-1.5 pl-5 text-background shadow-lg group-data-[position=bottom]/morph:top-auto group-data-[position=bottom]/morph:bottom-4 group-data-[position=corner]/morph:right-4 group-data-[position=corner]/morph:left-auto group-data-[position=corner]/morph:min-w-0 group-data-[position=corner]/morph:translate-x-0 group-data-[position=corner]/morph:pl-1.5 sm:group-data-[position=corner]/morph:right-6"
    >
        <a
            href="/"
            class="font-semibold group-data-[position=corner]/morph:hidden"
        >
            {@render logo()}
        </a>
        <div class="flex items-center gap-1">
            {@render actions?.()}
            <button
                type="button"
                popovertarget={menuId}
                class={cn(
                    buttonVariants({ variant: 'ghost', size: 'default' }),
                    'hover:bg-background/15 focus-visible:ring-background/60 hover:text-current',
                )}
            >
                {menuLabel}
                <HamburgerBars morph={icon} class="size-4.5" />
            </button>
        </div>
    </div>

    <div
        id={menuId}
        popover
        {@attach closeOnLink}
        aria-label={menuLabel}
        class="group/menu fixed inset-auto top-4 left-1/2 m-0 w-[min(calc(100vw-2rem),46rem)] border-0 -translate-x-1/2 overflow-visible rounded-[1.5rem] bg-foreground p-0 text-background shadow-2xl [clip-path:inset(0_round_1.5rem)] group-data-[position=bottom]/morph:top-auto group-data-[position=bottom]/morph:bottom-4 group-data-[position=corner]/morph:right-4 group-data-[position=corner]/morph:left-auto group-data-[position=corner]/morph:w-[min(calc(100vw-2rem),38rem)] group-data-[position=corner]/morph:translate-x-0 sm:group-data-[position=corner]/morph:right-6 motion-safe:transition-[clip-path,overlay,display] motion-safe:transition-discrete motion-safe:duration-500 motion-safe:ease-[var(--ease-snap,cubic-bezier(0.22,1,0.36,1))] motion-safe:not-open:duration-300 motion-safe:not-open:ease-[cubic-bezier(0.4,0,0.2,1)] motion-safe:not-open:[clip-path:var(--morph-from)] motion-safe:starting:open:[clip-path:var(--morph-from)] motion-reduce:transition-[opacity,overlay,display] motion-reduce:transition-discrete motion-reduce:duration-200 motion-reduce:not-open:opacity-0 motion-reduce:starting:open:opacity-0"
    >
        <div
            class="flex max-h-[calc(100dvh-2rem)] flex-col gap-8 overflow-y-auto overscroll-contain p-5 group-data-[position=bottom]/morph:flex-col-reverse sm:p-6 motion-safe:transition-opacity motion-safe:delay-150 motion-safe:duration-300 motion-safe:starting:opacity-0 motion-safe:group-not-open/menu:opacity-0 motion-safe:group-not-open/menu:delay-0 motion-safe:group-not-open/menu:duration-100"
        >
            <div class="flex items-center justify-between gap-4">
                <a href="/" class="pl-1 font-semibold">{@render logo()}</a>
                <button
                    type="button"
                    popovertarget={menuId}
                    popovertargetaction="hide"
                    data-menu-close
                    class={cn(
                        buttonVariants({
                            variant: 'secondary',
                            size: 'default',
                        }),
                        'bg-background/10 text-current hover:bg-background/20 focus-visible:ring-background/60',
                    )}
                >
                    {closeLabel}
                    <HamburgerBars
                        morph={icon}
                        class="size-4.5 group-open/menu:*:delay-150"
                    />
                </button>
            </div>

            <div class="relative grid gap-6 sm:grid-cols-[1.3fr_1fr]">
                <nav aria-label="Primary">
                    <ul role="list" class="group/list flex flex-col">
                        {#each links as link, i (link.href + link.label)}
                            <li class="group/item">
                                <a
                                    href={link.href}
                                    class="block rounded-lg px-1 py-1.5 font-heading text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)]/tight font-semibold tracking-tight outline-none transition-colors hover:text-background/70 focus-visible:ring-[3px] focus-visible:ring-background/60"
                                >
                                    {link.label}
                                </a>
                                {#if images}
                                    <div
                                        aria-hidden="true"
                                        class={cn(
                                            'absolute inset-y-0 right-0 w-[calc((100%-1.5rem)/2.3)] overflow-clip rounded-[1rem] opacity-0 transition-[opacity,scale] duration-300 ease-out group-focus-within/item:opacity-100 group-hover/item:opacity-100 max-sm:hidden motion-safe:starting:scale-[0.96]',
                                            i === 0 &&
                                                'group-not-has-[a:is(:hover,:focus-visible)]/list:opacity-100',
                                        )}
                                    >
                                        {#if link.image}
                                            <Picture
                                                box={4 / 5}
                                                sizes={(zoom) =>
                                                    `${zoom * 16}rem`}
                                                src={link.image}
                                                alt=""
                                                loading="lazy"
                                                class="size-full object-cover"
                                            />
                                        {:else}
                                            <div
                                                class={cn(
                                                    'size-full',
                                                    shades[i % shades.length],
                                                )}
                                            ></div>
                                        {/if}
                                    </div>
                                {/if}
                            </li>
                        {/each}
                    </ul>
                </nav>

                <div
                    class="relative flex flex-col justify-between gap-6 rounded-[1rem] bg-primary p-5 text-primary-foreground group-data-[images]/morph:self-end sm:group-data-[images]/morph:m-3 sm:group-data-[images]/morph:mt-48"
                >
                    {#if blurb}
                        <p class="text-pretty">{blurb}</p>
                    {/if}
                    <ActionButton
                        size="lg"
                        href={cta.href}
                        variant={cta.variant}
                        effect={cta.effect ?? 'none'}
                        class={cn(
                            'rounded-full focus-visible:ring-primary-foreground/60',
                            cta.variant === 'link' && 'text-current',
                            !cta.variant &&
                                'bg-primary-foreground text-primary hover:bg-primary-foreground/90',
                        )}
                    >
                        {cta.label}
                    </ActionButton>
                </div>
            </div>
        </div>
    </div>
</header>
