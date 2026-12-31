<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { HamburgerIconMorph } from '@/components/hamburger-icon';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderSlideItem = {
        title: string;
        description?: string;
        href: string;
        image?: PictureSource;
    };

    export type HeaderSlideSide = 'left' | 'right';

    export type HeaderSlidePosition = 'sticky' | 'static';

    export type HeaderSlideProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        items?: HeaderSlideItem[];
        menuLabel?: string;
        side?: HeaderSlideSide;
        eyebrow?: string;
        title?: string;
        description?: string;
        children?: Snippet;
        closeLabel?: string;
        icon?: HamburgerIconMorph;
        position?: HeaderSlidePosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { buttonVariants } from '@/components/ui/button';
    import { HamburgerBars } from '@/components/hamburger-icon';
    import { dialogMenu } from '@/lib/dialog-menu.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        items = [
            {
                title: 'Projects',
                description: 'Houses, schools and one lighthouse',
                href: '#',
            },
            {
                title: 'Studio',
                description: 'Twelve people in an old print shop',
                href: '#',
            },
            {
                title: 'Journal',
                description: 'Notes from the drawing board',
                href: '#',
            },
            {
                title: 'Contact',
                description: 'Visits by appointment',
                href: '#',
            },
        ],
        menuLabel = 'Menu',
        side = 'right',
        eyebrow = 'Architecture studio',
        title = 'Buildings that age well.',
        description = 'We design homes and public spaces in timber, brick and stone, made to last a hundred years.',
        children,
        closeLabel = 'Close',
        icon = 'pair',
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderSlideProps = $props();

    const uid = $props.id();
    const menuId = `${uid}-menu`;

    const tones = [
        'bg-[oklch(0.3_0_0)]',
        'bg-[oklch(0.24_0_0)]',
        'bg-[oklch(0.36_0_0)]',
        'bg-[oklch(0.27_0_0)]',
    ];

    let page = $state<HTMLElement | null>(null);
</script>

{#snippet logo()}
    {#if brand}
        {@render brand()}
    {:else}
        {name}
    {/if}
{/snippet}

<div
    bind:this={ref}
    {@attach dialogMenu}
    data-tlxk="header-slide"
    data-side={side}
    {...restProps}
    class={cn(
        'group/slide min-h-dvh overflow-x-clip bg-[var(--slide-menu,oklch(0.22_0.03_265))] [--slide-w:min(20rem,80vw)] sm:[--slide-w:min(30rem,64vw)] lg:[--slide-w:min(50rem,64vw)]',
        className,
    )}
>
    <div
        bind:this={page}
        class="min-h-dvh origin-[50%_calc(var(--slide-top,0px)+50dvh)] bg-background text-foreground [clip-path:inset(0_round_0)] motion-safe:transition-[scale,translate,clip-path] motion-safe:duration-700 motion-safe:ease-[var(--ease-snap,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-has-[dialog[open]]/slide:translate-x-[calc(var(--slide-w)*-1)] motion-safe:group-has-[dialog[open]]/slide:scale-[0.88] motion-safe:group-has-[dialog[open]]/slide:[clip-path:inset(var(--slide-top,0px)_0_calc(100%-var(--slide-top,0px)-100dvh)_0_round_2rem)] motion-safe:group-data-[side=left]/slide:group-has-[dialog[open]]/slide:translate-x-(--slide-w)"
    >
        <header
            data-position={position}
            class="sticky top-0 z-40 data-[position=static]:relative bg-background/80 backdrop-blur-md"
        >
            <div
                class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-6 px-4 sm:px-6"
            >
                <a
                    href="/"
                    class="rounded-sm font-semibold focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                    {@render logo()}
                </a>
                <div class="flex items-center gap-2 sm:gap-3">
                    {@render actions?.()}
                    <button
                        type="button"
                        commandfor={menuId}
                        command="show-modal"
                        aria-haspopup="dialog"
                        onclick={() =>
                            page?.style.setProperty(
                                '--slide-top',
                                `${-page.getBoundingClientRect().top}px`,
                            )}
                        class={cn(
                            buttonVariants({ variant: 'ghost', size: 'lg' }),
                            'border-border hover:bg-muted hover:text-current',
                        )}
                    >
                        {menuLabel}
                        <HamburgerBars morph={icon} class="size-4.5" />
                    </button>
                </div>
            </div>
        </header>

        {#if children}
            {@render children()}
        {:else}
            <div class="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32">
                {#if eyebrow}
                    <p class="mb-6 text-sm font-medium text-primary">
                        {eyebrow}
                    </p>
                {/if}
                <Heading
                    display
                    as="h1"
                    class="mb-0 max-w-4xl font-semibold text-balance"
                >
                    {title}
                </Heading>
                {#if description}
                    <p class="mt-8 max-w-xl text-pretty text-muted-foreground">
                        {description}
                    </p>
                {/if}
            </div>
        {/if}
    </div>

    <dialog
        id={menuId}
        aria-label={menuLabel}
        class="group/sheet fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-transparent motion-safe:transition-[overlay,display] motion-safe:transition-discrete motion-safe:duration-700 motion-reduce:bg-[var(--slide-menu,oklch(0.22_0.03_265))] motion-reduce:transition-[opacity,overlay,display] motion-reduce:transition-discrete motion-reduce:duration-200 motion-reduce:not-open:opacity-0 motion-reduce:starting:open:opacity-0"
    >
        <div
            class="absolute inset-y-0 right-0 flex w-(--slide-w) flex-col overflow-y-auto overscroll-contain mask-[linear-gradient(to_bottom,#000_calc(100%-3rem),transparent)] [scrollbar-width:none] group-not-open/sheet:overflow-hidden px-6 pb-16 group-data-[side=left]/slide:right-auto group-data-[side=left]/slide:left-0 motion-reduce:w-full sm:px-10"
        >
            <div
                class="flex h-16 shrink-0 items-center justify-end group-data-[side=left]/slide:justify-start motion-safe:transition-[opacity,translate] motion-safe:delay-300 motion-safe:duration-300 motion-safe:ease-out motion-safe:starting:opacity-0 motion-safe:group-not-open/sheet:opacity-0 motion-safe:group-not-open/sheet:delay-0 motion-safe:group-not-open/sheet:duration-200"
            >
                <button
                    type="button"
                    commandfor={menuId}
                    command="close"
                    data-menu-close
                    class={cn(
                        buttonVariants({ variant: 'ghost', size: 'lg' }),
                        'border-white/25 hover:bg-white/10 focus-visible:ring-white/60 hover:text-current',
                    )}
                >
                    {closeLabel}
                    <HamburgerBars
                        morph={icon}
                        class="size-4.5 group-open/sheet:*:delay-200"
                    />
                </button>
            </div>

            <nav
                aria-label="Primary"
                class="relative my-auto grid gap-10 overflow-x-clip py-10 lg:grid-cols-[1fr_15rem] lg:items-center"
            >
                <ul role="list" class="group/list flex flex-col gap-5">
                    {#each items as item, i (item.href + item.title)}
                        <li class="group/item">
                            <div
                                style:--i={i}
                                class="motion-safe:transition-[translate,opacity] motion-safe:delay-[calc(var(--i)*60ms+200ms)] motion-safe:duration-500 motion-safe:ease-[var(--ease-snap,cubic-bezier(0.22,1,0.36,1))] motion-safe:starting:translate-x-10 motion-safe:starting:opacity-0 motion-safe:group-not-open/sheet:opacity-0 motion-safe:group-not-open/sheet:delay-0 motion-safe:group-not-open/sheet:duration-200 motion-safe:group-data-[side=left]/slide:starting:-translate-x-10"
                            >
                                <a
                                    href={item.href}
                                    class="inline-block rounded-sm font-heading text-[clamp(2rem,1.5rem+2vw,3.5rem)]/[1.05] font-semibold tracking-tight transition-colors group-has-[a:hover]/list:text-white/45 hover:text-white! focus-visible:ring-[3px] focus-visible:ring-white/60 focus-visible:outline-none"
                                >
                                    {item.title}
                                </a>
                                {#if item.description}
                                    <p class="mt-1 text-sm text-white/70">
                                        {item.description}
                                    </p>
                                {/if}
                            </div>
                            <div
                                aria-hidden="true"
                                class={cn(
                                    'absolute top-1/2 right-0 aspect-4/5 w-60 -translate-y-1/2 overflow-clip rounded-2xl opacity-0 transition-[opacity,scale] duration-300 ease-out group-focus-within/item:opacity-100 group-hover/item:opacity-100 max-lg:hidden motion-safe:starting:scale-[0.94] motion-safe:starting:opacity-0! motion-safe:group-not-open/sheet:opacity-0! motion-safe:group-not-open/sheet:duration-200',
                                    i === 0 &&
                                        'group-not-has-[a:is(:hover,:focus-visible)]/list:opacity-100 motion-safe:delay-500 motion-safe:duration-500 motion-safe:group-has-[a:is(:hover,:focus-visible)]/list:delay-0 motion-safe:group-not-open/sheet:delay-0',
                                )}
                            >
                                {#if item.image}
                                    <Picture
                                        box={4 / 5}
                                        sizes={(zoom) => `${zoom * 15}rem`}
                                        src={item.image}
                                        alt=""
                                        loading="lazy"
                                        class="size-full object-cover"
                                    />
                                {:else}
                                    <div
                                        class={cn(
                                            'size-full',
                                            tones[i % tones.length],
                                        )}
                                    ></div>
                                {/if}
                            </div>
                        </li>
                    {/each}
                </ul>
            </nav>
        </div>
    </dialog>
</div>
