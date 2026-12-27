<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderDropItem = {
        title: string;
        description?: string;
        href: string;
    };

    export type HeaderDropPosition = 'sticky' | 'static';

    export type HeaderDropProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        name?: string;
        brand?: Snippet;
        actions?: Snippet;
        items?: HeaderDropItem[];
        menuLabel?: string;
        eyebrow?: string;
        title?: string;
        description?: string;
        children?: Snippet;
        position?: HeaderDropPosition;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { dialogMenu } from '@/lib/dialog-menu.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        actions,
        items = [
            {
                title: 'By the sea',
                description: 'Coastal homes and seafront flats',
                href: '#',
            },
            {
                title: 'Evergreen',
                description: 'Golf, parks and forest views',
                href: '#',
            },
            {
                title: 'Urban living',
                description: 'City centre lofts and studios',
                href: '#',
            },
            {
                title: 'Rare finds',
                description: 'One of a kind, by appointment',
                href: '#',
            },
        ],
        menuLabel = 'Menu',
        eyebrow = 'Homes in three countries',
        title = 'Life, a little higher.',
        description = 'Houses and flats we have walked through ourselves, from the coast to the city.',
        children,
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderDropProps = $props();

    const uid = $props.id();
    const menuId = `${uid}-menu`;

    const tones = [
        'bg-[var(--drop-card-1,oklch(0.32_0.08_265))]',
        'bg-[var(--drop-card-2,oklch(0.38_0.08_160))]',
        'bg-[var(--drop-card-3,oklch(0.3_0.06_340))]',
        'bg-[var(--drop-card-4,oklch(0.26_0.01_260))]',
    ];

    let page = $state<HTMLElement | null>(null);
</script>

{#snippet logo()}
    {#if brand}
        {@render brand()}
    {:else}
        <span class="flex items-center gap-2.5">
            <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                class="size-5"
            >
                <path
                    d="M4 20 12 4l8 16M8.5 13h7"
                    stroke="currentColor"
                    stroke-width="2.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                />
            </svg>
            <span
                class="-mr-[0.32em] text-sm font-semibold tracking-[0.32em] uppercase"
            >
                {name}
            </span>
        </span>
    {/if}
{/snippet}

<div
    bind:this={ref}
    {@attach dialogMenu}
    data-tlxk="header-drop"
    {...restProps}
    class={cn('group/drop min-h-dvh bg-muted', className)}
>
    <div
        bind:this={page}
        class="min-h-dvh origin-[50%_calc(var(--drop-top,0px)+50dvh)] bg-background [clip-path:inset(0_round_0)] motion-safe:transition-[scale,translate,clip-path] motion-safe:duration-700 motion-safe:ease-[var(--ease-snap,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-has-[dialog[open]]/drop:translate-y-[45dvh] motion-safe:group-has-[dialog[open]]/drop:scale-[0.6] motion-safe:group-has-[dialog[open]]/drop:[clip-path:inset(var(--drop-top,0px)_0_calc(100%-var(--drop-top,0px)-100dvh)_0_round_2.5rem)] sm:motion-safe:group-has-[dialog[open]]/drop:translate-y-[36dvh]"
    >
        <header
            data-position={position}
            class="sticky top-0 z-40 data-[position=static]:relative bg-background/80 backdrop-blur-md"
        >
            <div
                class="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6"
            >
                <a
                    href="/"
                    class="rounded-sm focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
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
                                '--drop-top',
                                `${-page.getBoundingClientRect().top}px`,
                            )}
                        class="flex h-10 items-center gap-2 rounded-full bg-foreground px-4 max-[24rem]:px-3 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                        <span class="max-[24rem]:sr-only">{menuLabel}</span>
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
        </header>

        {#if children}
            {@render children()}
        {:else}
            <div
                class="mx-auto flex max-w-4xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32"
            >
                {#if eyebrow}
                    <p class="mb-6 text-sm font-medium text-primary">
                        {eyebrow}
                    </p>
                {/if}
                <Heading
                    as="h1"
                    class="mb-0 text-[clamp(2.75rem,1.5rem+5vw,6rem)]/[0.95] font-semibold tracking-tighter text-balance"
                >
                    {title}
                </Heading>
                {#if description}
                    <p
                        class="mt-8 max-w-xl text-lg text-pretty text-muted-foreground"
                    >
                        {description}
                    </p>
                {/if}
            </div>
        {/if}
    </div>

    <dialog
        id={menuId}
        aria-label={menuLabel}
        class="group/sheet fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-visible bg-transparent p-0 text-foreground backdrop:bg-transparent motion-safe:transition-[overlay,display] motion-safe:transition-discrete motion-safe:duration-700 motion-reduce:bg-muted motion-reduce:transition-[opacity,overlay,display] motion-reduce:transition-discrete motion-reduce:duration-200 motion-reduce:not-open:opacity-0 motion-reduce:starting:open:opacity-0"
    >
        <div
            class="mx-auto flex max-h-dvh w-full max-w-5xl flex-col overflow-y-auto overscroll-contain [mask-image:linear-gradient(to_bottom,#000_calc(100%-3rem),transparent)] [scrollbar-width:none] group-not-open/sheet:overflow-hidden px-4 pb-12 sm:px-6"
        >
            <div
                class="flex h-16 shrink-0 items-center justify-end motion-safe:transition-[opacity,translate] motion-safe:delay-200 motion-safe:duration-300 motion-safe:ease-out motion-safe:starting:-translate-y-3 motion-safe:starting:opacity-0 motion-safe:group-not-open/sheet:-translate-y-3 motion-safe:group-not-open/sheet:opacity-0 motion-safe:group-not-open/sheet:delay-0 motion-safe:group-not-open/sheet:duration-200"
            >
                <button
                    type="button"
                    commandfor={menuId}
                    command="close"
                    class="flex h-10 items-center gap-2 rounded-full bg-foreground px-4 max-[24rem]:px-3 text-sm font-medium text-background transition-opacity hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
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

            <nav aria-label="Primary">
                <ul role="list" class="grid gap-2 sm:grid-cols-4 sm:gap-3">
                    {#each items as item, i (item.href + item.title)}
                        <li
                            style:--i={i}
                            style:--r={items.length - 1 - i}
                            class={cn(
                                'relative flex items-center justify-between gap-4 rounded-[1rem] p-4 text-white focus-within:ring-[3px] focus-within:ring-ring/60 sm:aspect-4/5 sm:flex-col-reverse sm:items-start sm:p-5',
                                'motion-safe:transition-[translate] motion-safe:delay-[calc(var(--r)*70ms)] sm:motion-safe:delay-[calc(var(--i)*70ms)] motion-safe:duration-700 motion-safe:ease-[var(--ease-snap,cubic-bezier(0.22,1,0.36,1))] motion-safe:starting:-translate-y-[110dvh] motion-safe:group-not-open/sheet:-translate-y-[110dvh] motion-safe:group-not-open/sheet:delay-0 motion-safe:group-not-open/sheet:duration-500',
                                tones[i % tones.length],
                            )}
                        >
                            {#if item.description}
                                <p class="text-sm text-white/80 max-sm:hidden">
                                    {item.description}
                                </p>
                            {/if}
                            <a
                                href={item.href}
                                class="font-heading text-xl font-semibold tracking-tight outline-none after:absolute after:inset-0 after:rounded-[inherit] sm:mb-auto sm:rotate-180 sm:text-[clamp(1.5rem,1rem+1.5vw,2.25rem)] sm:[writing-mode:vertical-rl]"
                            >
                                {item.title}
                            </a>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                aria-hidden="true"
                                class="size-5 shrink-0 sm:hidden"
                            >
                                <path
                                    d="M5 12h14M13 6l6 6-6 6"
                                    stroke="currentColor"
                                    stroke-width="2"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                />
                            </svg>
                        </li>
                    {/each}
                </ul>
            </nav>
        </div>
    </dialog>
</div>
