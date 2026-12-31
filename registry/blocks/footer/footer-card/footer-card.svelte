<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterLink = { label: string; href: string };
    export type FooterColumn = { title: string; links: FooterLink[] };
    export type FooterSocial = {
        label: string;
        href: string;
        icon: 'x' | 'instagram' | 'linkedin' | 'youtube';
    };
    export type FooterCta = {
        title: string;
        description?: string;
        link: FooterLink;
    };

    export type FooterCardProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        brand?: Snippet;
        tagline?: string;
        socials?: FooterSocial[];
        columns?: FooterColumn[];
        legal?: FooterLink[];
        copyright?: string;
        wordmark?: string;
        cta?: FooterCta | null;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';

    const linkStyles =
        'rounded-sm bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat wrap-anywhere transition-[background-size,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:bg-size-[100%_1px] hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none';

    const defaultColumns: FooterColumn[] = [
        {
            title: 'Stay',
            links: [
                { label: 'Cabins', href: '#' },
                { label: 'Sauna', href: '#' },
                { label: 'Winter rates', href: '#' },
            ],
        },
        {
            title: 'Visit',
            links: [
                { label: 'Getting here', href: '#' },
                { label: 'Walks nearby', href: '#' },
                { label: 'Gift cards', href: '#' },
            ],
        },
        {
            title: 'About',
            links: [
                { label: 'Our story', href: '#' },
                { label: 'Jobs', href: '#' },
                { label: 'Press', href: '#' },
            ],
        },
    ];

    let {
        ref = $bindable(null),
        brand,
        tagline = 'Nine cabins by the fjord, open all year.',
        socials = [
            { label: 'X', href: '#', icon: 'x' },
            { label: 'Instagram', href: '#', icon: 'instagram' },
            { label: 'LinkedIn', href: '#', icon: 'linkedin' },
        ],
        columns = defaultColumns,
        legal = [
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
            { label: 'Cookie settings', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
        wordmark = 'Northlight',
        cta = {
            title: 'Stay a night, or stay a week',
            description:
                'You can move your dates until the day before you arrive.',
            link: { label: 'See free dates', href: '#' },
        },
        effect = 'none',
        class: className,
        ...restProps
    }: FooterCardProps = $props();

    function scrollFallback(node: HTMLElement) {
        if (CSS.supports('animation-timeline', 'view()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/view-progress.js').then(({ viewProgress }) => {
            if (!cancelled) {
                stop = viewProgress(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    }
</script>

{#snippet icon(name: FooterSocial['icon'])}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-4"
    >
        {#if name === 'x'}
            <path d="M4 4h4.5L20 20h-4.5ZM20 4l-6.6 7.2M4 20l6.6-7.2" />
        {:else if name === 'instagram'}
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
        {:else if name === 'linkedin'}
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
        {:else}
            <rect x="2" y="5" width="20" height="14" rx="4" />
            <path d="m10 9 5 3-5 3Z" fill="currentColor" />
        {/if}
    </svg>
{/snippet}

<footer
    bind:this={ref}
    {@attach scrollFallback}
    data-tlxk="footer-card"
    {...restProps}
    class={cn('view-track [--view-edge:entry] p-2 sm:p-3', className)}
>
    <div
        class="@container overflow-clip rounded-[calc(var(--radius)*2.5)] bg-foreground p-1.5 text-background dark:bg-muted dark:text-foreground"
    >
        {#if cta}
            <div
                class="mx-auto flex max-w-6xl flex-col items-start gap-8 px-5 pt-16 pb-14 sm:px-6 sm:pt-24 lg:flex-row lg:items-end lg:justify-between"
            >
                <div>
                    <p
                        class="max-w-2xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
                    >
                        {cta.title}
                    </p>
                    {#if cta.description}
                        <p class="mt-5 max-w-md text-pretty opacity-80">
                            {cta.description}
                        </p>
                    {/if}
                </div>
                <ActionButton
                    size="lg"
                    href={cta.link.href}
                    {effect}
                    class="shrink-0 bg-background text-foreground hover:bg-background/90 focus-visible:ring-background/50 dark:bg-foreground dark:text-background dark:hover:bg-foreground/90 dark:focus-visible:ring-ring/50"
                >
                    {cta.link.label}
                </ActionButton>
            </div>
        {/if}

        {#if wordmark}
            <p
                aria-hidden="true"
                data-tlxk="footer-card-wordmark"
                style:--chars={Math.max(wordmark.length, 4)}
                class="pointer-events-none -mb-[0.22em] view-steps [--move-from:0_70%] [--view-ease:cubic-bezier(0.22,1,0.36,1)] [--view-from:0.35] [--view-steps:view-move] overflow-clip pt-[0.12em] text-center font-heading text-[length:min(calc(96cqi/(var(--chars)*var(--fit,var(--kit-fit,0.47)))),20rem)] leading-[0.9] font-bold tracking-tighter whitespace-nowrap text-current/15 select-none"
            >
                {wordmark}
            </p>
        {/if}

        <div
            class="relative rounded-[calc(var(--radius)*2.5-0.375rem)] bg-background text-foreground"
        >
            <div class="mx-auto max-w-6xl px-5 pt-12 pb-6 sm:px-6 sm:pt-16">
                <div
                    style:--columns={Math.max(columns.length, 1)}
                    class="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-[1.5fr_repeat(var(--columns),1fr)]"
                >
                    <div class="col-span-full max-w-xs lg:col-span-1">
                        <a
                            href="/"
                            class="rounded-sm font-heading text-xl font-semibold tracking-tight outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {#if brand}
                                {@render brand()}
                            {:else}
                                {wordmark || 'YourProject'}
                            {/if}
                        </a>
                        {#if tagline}
                            <p class="mt-3 text-pretty text-muted-foreground">
                                {tagline}
                            </p>
                        {/if}
                        {#if socials.length}
                            <ul role="list" class="mt-5 -ml-3 flex">
                                {#each socials as social (social.href + social.label)}
                                    <li>
                                        <a
                                            href={social.href}
                                            aria-label={social.label}
                                            class="grid size-10 place-items-center rounded-full transition-colors duration-300 outline-none hover:bg-foreground hover:text-background focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                        >
                                            {@render icon(social.icon)}
                                        </a>
                                    </li>
                                {/each}
                            </ul>
                        {/if}
                    </div>

                    {#each columns as column (column.title)}
                        <nav
                            aria-label={column.title}
                            class="max-sm:last:even:col-span-full"
                        >
                            <p class="text-sm text-muted-foreground">
                                {column.title}
                            </p>
                            <ul
                                role="list"
                                class="mt-4 flex flex-col items-start gap-2.5"
                            >
                                {#each column.links as link (link.href + link.label)}
                                    <li>
                                        <a href={link.href} class={linkStyles}>
                                            {link.label}
                                        </a>
                                    </li>
                                {/each}
                            </ul>
                        </nav>
                    {/each}
                </div>

                <div
                    class="mt-14 flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
                >
                    <p>{copyright}</p>
                    {#if legal.length}
                        <nav aria-label="Legal">
                            <ul
                                role="list"
                                class="flex flex-wrap gap-x-6 gap-y-2"
                            >
                                {#each legal as link (link.href + link.label)}
                                    <li>
                                        <a href={link.href} class={linkStyles}>
                                            {link.label}
                                        </a>
                                    </li>
                                {/each}
                            </ul>
                        </nav>
                    {/if}
                </div>
            </div>
        </div>
    </div>
</footer>
