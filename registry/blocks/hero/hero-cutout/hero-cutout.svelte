<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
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
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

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
        <div class="flex">
            <div
                class="flex min-w-0 flex-1 items-center rounded-t-(--hero-r) -mb-1 bg-(--hero-card) px-6 pb-4 sm:px-10 sm:pb-5"
            >
                <a
                    href="/"
                    class="rounded-md text-lg font-semibold outline-none focus-visible:ring-[3px] focus-visible:ring-primary-foreground/50"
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
                class="relative max-w-[62%] min-w-0 pb-3 pl-3 text-foreground before:absolute before:bottom-0 before:left-0 before:size-(--hero-r) before:bg-[radial-gradient(circle_at_100%_0,transparent_calc(var(--hero-r)-0.5px),var(--hero-card)_var(--hero-r))] sm:pb-4 sm:pl-4"
            >
                <ul
                    role="list"
                    class="flex gap-1 overflow-x-auto [scrollbar-width:none]"
                >
                    {#each links as link (link.href + link.label)}
                        <li class="shrink-0">
                            <a
                                href={link.href}
                                class="inline-flex h-11 items-center rounded-full border bg-background px-4 text-sm font-medium transition-colors outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:px-5"
                            >
                                {link.label}
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>
        </div>

        <div
            class="flex flex-1 flex-col justify-end rounded-tr-(--hero-r) rounded-br-(--hero-r) bg-(--hero-card) px-6 pt-16 sm:px-10"
        >
            {#if eyebrow}
                <p class="mb-5 text-sm font-medium opacity-90">{eyebrow}</p>
            {/if}
            <Heading
                as="h1"
                class="mb-0 max-w-[14ch] text-[clamp(2.75rem,1.4rem+5vw,6rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-current"
            >
                {title}
            </Heading>
            {#if description}
                <p class="mt-6 max-w-md text-pretty sm:text-lg">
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
                <a
                    href={primary.href}
                    class="inline-flex size-12 shrink-0 items-center justify-center gap-2 rounded-full bg-foreground text-sm font-medium text-background transition-opacity outline-none hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:h-14 sm:w-auto sm:px-7"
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
                        class="size-4"
                    >
                        <path d="M7 17 17 7M8 7h9v9" />
                    </svg>
                </a>
            </div>
        </div>
    </div>
</section>
