<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeaderRevealLink = {
        label: string;
        description?: string;
        href: string;
    };

    export type HeaderRevealPosition = 'sticky' | 'static';

    export type HeaderRevealProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        mark?: string;
        menuLabel?: string;
        links?: HeaderRevealLink[];
        eyebrow?: string;
        title?: string;
        action?: string;
        actions?: Snippet;
        children?: Snippet;
        position?: HeaderRevealPosition;
    };
</script>

<script lang="ts">
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        mark = 'A',
        menuLabel = 'Menu',
        links = [
            { label: 'Home', description: 'Welcome', href: '#' },
            { label: 'Work', description: 'What we have made', href: '#' },
            { label: 'Services', description: 'What we offer', href: '#' },
            { label: 'About', description: 'Who we are', href: '#' },
            { label: 'Contact', description: 'Get in touch', href: '#' },
        ],
        eyebrow = 'Design and front-end studio',
        title = 'Building for the modern web.',
        action = 'View the showcase',
        actions,
        children,
        position = 'sticky',
        class: className,
        ...restProps
    }: HeaderRevealProps = $props();

    function dismiss(node: HTMLElement) {
        const details = node.querySelector('details');

        if (!details) {
            return;
        }

        const offClick = on(document, 'click', (event) => {
            if (details.open && !node.contains(event.target as Node)) {
                details.open = false;
            }
        });

        const offKey = on(document, 'keydown', (event) => {
            if (event.key === 'Escape' && details.open) {
                details.open = false;
                details.querySelector('summary')?.focus();
            }
        });

        return () => {
            offClick();
            offKey();
        };
    }
</script>

<div
    bind:this={ref}
    data-tlxk="header-reveal"
    style:--cols={links.length}
    {...restProps}
    class={cn(
        'group/reveal grid min-h-dvh grid-rows-[auto_1fr] bg-foreground text-background',
        className,
    )}
>
    <header
        {@attach dismiss}
        data-position={position}
        class="sticky -top-10 z-40 data-[position=static]:relative bg-foreground pt-10"
    >
        {#if actions}
            <div
                class="absolute top-10 right-6 flex h-20 items-center gap-3 sm:right-8"
            >
                {@render actions()}
            </div>
        {/if}
        <details
            class="group/menu [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip open:details-content:h-auto motion-safe:details-content:transition-[height,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-500"
        >
            <summary
                class="mx-auto grid size-20 cursor-pointer list-none place-items-center font-heading text-4xl font-bold outline-none transition-colors hover:bg-background hover:text-foreground focus-visible:ring-4 focus-visible:ring-ring/60 group-open/menu:bg-background group-open/menu:text-foreground [&::-webkit-details-marker]:hidden"
            >
                <span aria-hidden="true">{mark}</span>
                <span class="sr-only">{menuLabel}</span>
            </summary>

            <nav aria-label="Primary">
                <ul
                    role="list"
                    class="mx-auto grid max-h-[calc(100dvh-5rem)] max-w-6xl gap-1 overflow-y-auto overscroll-contain px-6 py-10 sm:px-8 md:grid-cols-[repeat(var(--cols),minmax(0,1fr))] md:gap-6 md:py-16"
                >
                    {#each links as link, i (link.href + link.label)}
                        <li
                            style:--i={i}
                            class="translate-y-4 opacity-0 group-open/menu:translate-y-0 group-open/menu:opacity-100 motion-safe:transition-[translate,opacity] motion-safe:delay-[calc(var(--i)*60ms+150ms)] motion-safe:duration-500 motion-reduce:translate-y-0"
                        >
                            <a
                                href={link.href}
                                class="group/link flex items-center justify-between gap-4 rounded-md py-2 outline-none focus-visible:ring-[3px] focus-visible:ring-background/60 md:flex-col md:items-center"
                            >
                                <span
                                    class="font-heading text-2xl font-semibold text-background/80 transition-colors group-hover/link:text-background lg:text-4xl"
                                >
                                    {link.label}
                                </span>
                                <span
                                    aria-hidden="true"
                                    class="h-px flex-1 bg-background/25 md:hidden"
                                ></span>
                                {#if link.description}
                                    <span class="text-sm text-background/70">
                                        {link.description}
                                    </span>
                                {/if}
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>
        </details>
    </header>

    <div class="relative isolate flex flex-col text-foreground">
        <div
            aria-hidden="true"
            class="absolute inset-x-0 top-0 bottom-0 -z-10 bg-background motion-safe:transition-[inset,border-radius] motion-safe:duration-500 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] group-has-[summary:hover]/reveal:inset-x-4 group-has-[summary:hover]/reveal:top-4 group-has-[summary:hover]/reveal:rounded-t-[calc(var(--radius)*2)] sm:group-has-[summary:hover]/reveal:inset-x-8"
        ></div>
        {#if children}
            {@render children()}
        {:else}
            <div
                class="mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-between px-6 pt-16 pb-12 text-center sm:px-8"
            >
                {#if eyebrow}
                    <p class="text-xl text-balance text-muted-foreground">
                        {eyebrow}
                    </p>
                {/if}
                <Heading
                    as="h1"
                    class="mb-0 py-[18vh] text-[clamp(3rem,1.5rem+6vw,6.5rem)]/[0.95] font-bold tracking-tighter text-balance"
                >
                    {title}
                </Heading>
                {#if action}
                    <p
                        class="text-xl font-semibold tracking-tight after:mx-auto after:mt-6 after:block after:h-20 after:w-px after:bg-foreground"
                    >
                        {action}
                    </p>
                {/if}
            </div>
        {/if}
    </div>
</div>
