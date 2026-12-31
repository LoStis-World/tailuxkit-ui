<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroCutoutProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        brand?: Snippet;
        links?: HeroLink[];
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        menuLabel?: string;
        icon?: HamburgerIconMorph;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button, buttonVariants } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { HamburgerBars } from '@/components/hamburger-icon';
    import { detailsMenu } from '@/lib/details-menu.js';

    const defaultLinks: HeroLink[] = [
        { label: 'Work', href: '#' },
        { label: 'Studio', href: '#' },
        { label: 'Journal', href: '#' },
        { label: 'Contact', href: '#' },
    ];

    let {
        ref = $bindable(null),
        brand,
        links = defaultLinks,
        eyebrow = 'Design studio, Bergen',
        title = 'Brands that leave room to breathe',
        description = 'We shape identities, websites and packaging for companies that would rather be clear than loud.',
        primary = { label: 'Start a project', href: '#' },
        menuLabel = 'Menu',
        icon = 'pair',
        class: className,
        ...restProps
    }: HeroCutoutProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-cutout"
    {...restProps}
    class={cn(
        'px-3 pt-3 [--hero-card:var(--primary)] [--hero-r:1.75rem] sm:px-4 sm:pt-4',
        className,
    )}
>
    <div class="flex min-h-[min(46rem,85svh)] flex-col text-primary-foreground">
        <div class="relative flex">
            <div
                class="flex min-w-0 flex-1 items-center rounded-t-(--hero-r) -mb-1 bg-(--hero-card) px-6 pb-4 sm:px-10 sm:pb-5"
            >
                <a
                    href="/"
                    class="rounded-md font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-primary-foreground/50"
                >
                    {#if brand}
                        {@render brand()}
                    {:else}
                        YourProject
                    {/if}
                </a>
            </div>

            <nav
                aria-label="Primary"
                class="relative max-w-[62%] min-w-0 pb-4 pl-4 text-foreground before:absolute before:bottom-0 before:left-0 before:size-(--hero-r) before:bg-[radial-gradient(circle_at_100%_0,transparent_calc(var(--hero-r)-0.5px),var(--hero-card)_var(--hero-r))] max-md:hidden"
            >
                <ul
                    role="list"
                    class="flex gap-1 overflow-x-auto [scrollbar-width:none]"
                >
                    {#each links as link (link.href + link.label)}
                        <li class="shrink-0">
                            <a
                                href={link.href}
                                class={cn(
                                    buttonVariants({
                                        variant: 'outline',
                                        size: 'lg',
                                    }),
                                    'bg-background hover:bg-muted',
                                )}
                            >
                                {link.label}
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>

            <details
                {@attach detailsMenu}
                class="group/menu text-foreground motion-safe:details-content:transition-[content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-[calc(600ms*var(--motion-tempo,1))] md:hidden"
            >
                <summary
                    class="relative block cursor-pointer list-none pb-3 pl-3 outline-none select-none before:absolute before:bottom-0 before:left-0 before:size-(--hero-r) before:bg-[radial-gradient(circle_at_100%_0,transparent_calc(var(--hero-r)-0.5px),var(--hero-card)_var(--hero-r))] [&::-webkit-details-marker]:hidden"
                >
                    <span
                        class="relative z-20 grid size-11 place-items-center rounded-full border bg-background transition-colors hover:bg-muted in-focus-visible:ring-[3px] in-focus-visible:ring-ring/50"
                    >
                        <span class="sr-only">{menuLabel}</span>
                        <HamburgerBars morph={icon} class="size-6" />
                    </span>
                </summary>

                <div
                    class="absolute top-0 right-0 z-10 grid w-14 grid-rows-[3.5rem_0fr] rounded-bl-(--hero-r) bg-background group-open/menu:w-[62%] group-open/menu:grid-rows-[3.5rem_1fr] before:absolute before:top-0 before:right-full before:size-(--hero-r) before:bg-[radial-gradient(circle_at_0_100%,transparent_calc(var(--hero-r)-0.5px),var(--background)_var(--hero-r))] after:absolute after:top-full after:right-0 after:size-(--hero-r) after:bg-[radial-gradient(circle_at_0_100%,transparent_calc(var(--hero-r)-0.5px),var(--background)_var(--hero-r))] motion-safe:transition-[width,grid-template-rows] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-open/menu:starting:w-14 motion-safe:group-open/menu:starting:grid-rows-[3.5rem_0fr]"
                >
                    <nav
                        aria-label="Primary"
                        class="row-start-2 max-h-[50svh] min-h-0 overflow-x-clip overflow-y-auto overscroll-contain [scrollbar-width:none]"
                    >
                        <ul role="list" class="pb-4 pl-6">
                            {#each links as link, i (link.href + link.label)}
                                <li
                                    style:--i={i}
                                    class="border-b last:border-b-0 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(150ms*var(--motion-tempo,1))] motion-safe:group-open/menu:delay-[calc(var(--i)*45ms+140ms)] motion-safe:group-open/menu:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-not-open/menu:opacity-0 motion-safe:group-open/menu:starting:translate-x-6 motion-safe:group-open/menu:starting:opacity-0"
                                >
                                    <a
                                        href={link.href}
                                        class="block rounded-sm py-3.5 font-medium whitespace-nowrap outline-none hover:text-muted-foreground focus-visible:underline"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            {/each}
                        </ul>
                    </nav>
                </div>
            </details>
        </div>

        <div
            class="flex flex-1 flex-col justify-end rounded-tr-(--hero-r) rounded-br-(--hero-r) bg-(--hero-card) px-6 pt-16 sm:px-10"
        >
            {#if eyebrow}
                <p class="mb-5 text-sm font-medium opacity-90">{eyebrow}</p>
            {/if}
            <Heading
                display
                as="h1"
                class="mb-0 max-w-[14ch] font-semibold text-current"
            >
                {title}
            </Heading>
            {#if description}
                <p class="mt-6 max-w-md text-pretty">
                    {description}
                </p>
            {/if}
        </div>

        <div class="flex">
            <div
                class="min-w-0 flex-1 -mt-1 rounded-b-(--hero-r) bg-(--hero-card)"
            ></div>

            <div
                class="relative flex items-end pt-3 pl-3 before:absolute before:top-0 before:left-0 before:size-(--hero-r) before:bg-[radial-gradient(circle_at_100%_100%,transparent_calc(var(--hero-r)-0.5px),var(--hero-card)_var(--hero-r))] sm:pt-4 sm:pl-4"
            >
                <Button
                    size="lg"
                    href={primary.href}
                    class="rounded-full bg-foreground text-background hover:bg-foreground/90 max-sm:w-10 max-sm:px-0"
                >
                    <span class="max-sm:sr-only">{primary.label}</span>
                    <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        class="size-4 sm:-me-[0.29rem]"
                    >
                        <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                </Button>
            </div>
        </div>
    </div>
</section>
