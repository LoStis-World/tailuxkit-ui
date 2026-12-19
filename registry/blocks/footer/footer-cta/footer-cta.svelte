<script lang="ts" module>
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

    export type FooterCtaProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        brand?: Snippet;
        title?: string;
        description?: string;
        action?: FooterLink | null;
        tagline?: string;
        rating?: string;
        columns?: FooterColumn[];
        socials?: FooterSocial[];
        copyright?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const defaultColumns: FooterColumn[] = [
        {
            title: 'Product',
            links: [
                { label: 'Overview', href: '#' },
                { label: 'Features', href: '#' },
                { label: 'Pricing', href: '#' },
                { label: 'Releases', href: '#' },
            ],
        },
        {
            title: 'Company',
            links: [
                { label: 'About', href: '#' },
                { label: 'Careers', href: '#' },
                { label: 'Press', href: '#' },
            ],
        },
        {
            title: 'Resources',
            links: [
                { label: 'Blog', href: '#' },
                { label: 'Help centre', href: '#' },
                { label: 'Events', href: '#' },
            ],
        },
        {
            title: 'Legal',
            links: [
                { label: 'Terms', href: '#' },
                { label: 'Privacy', href: '#' },
                { label: 'Cookies', href: '#' },
            ],
        },
    ];

    let {
        ref = $bindable(null),
        brand,
        title = 'Open your shop this week',
        description = 'Try every feature free for 14 days. No card needed.',
        action = { label: 'Get started', href: '#' },
        tagline = 'Everything a small shop needs, from the first product to the thousandth order.',
        rating = '4.8 from 2,300 reviews',
        columns = defaultColumns,
        socials = [
            { label: 'X', href: '#', icon: 'x' },
            { label: 'Instagram', href: '#', icon: 'instagram' },
            { label: 'LinkedIn', href: '#', icon: 'linkedin' },
            { label: 'YouTube', href: '#', icon: 'youtube' },
        ],
        copyright = `© ${new Date().getFullYear()} Shopwise`,
        class: className,
        ...restProps
    }: FooterCtaProps = $props();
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
    data-tlxk="footer-cta"
    {...restProps}
    class={cn('px-4 py-6 sm:px-6', className)}
>
    <div class="mx-auto max-w-6xl rounded-3xl bg-muted/60 px-6 py-10 sm:px-10">
        {#if title || action}
            <div
                class="flex flex-col gap-6 border-b pb-10 sm:flex-row sm:items-center sm:justify-between"
            >
                <div>
                    {#if title}
                        <p
                            class="font-heading text-xl font-semibold tracking-tight"
                        >
                            {title}
                        </p>
                    {/if}
                    {#if description}
                        <p class="mt-1 text-sm text-muted-foreground">
                            {description}
                        </p>
                    {/if}
                </div>
                {#if action}
                    <a
                        href={action.href}
                        class="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full bg-foreground py-1 pr-5 pl-1 text-sm font-medium text-background transition-opacity outline-none hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:self-auto"
                    >
                        <span
                            aria-hidden="true"
                            class="grid size-8 place-items-center rounded-full bg-background/15"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                class="size-3.5"
                            >
                                <path d="M13 2 4 14h7l-1 8 9-12h-7Z" />
                            </svg>
                        </span>
                        {action.label}
                    </a>
                {/if}
            </div>
        {/if}

        <div
            class="grid grid-cols-2 gap-10 pt-10 sm:grid-cols-4 lg:grid-cols-[1.6fr_repeat(4,1fr)]"
        >
            <div class="col-span-full max-w-xs lg:col-span-1">
                <a href="/" class="text-lg font-semibold">
                    {#if brand}
                        {@render brand()}
                    {:else}
                        Shopwise
                    {/if}
                </a>
                {#if tagline}
                    <p class="mt-3 text-sm text-pretty text-muted-foreground">
                        {tagline}
                    </p>
                {/if}
                {#if rating}
                    <p
                        class="mt-5 flex flex-col gap-1 text-xs text-muted-foreground"
                    >
                        <span
                            class="text-base tracking-widest text-primary"
                            aria-hidden="true"
                        >
                            ★★★★★
                        </span>
                        {rating}
                    </p>
                {/if}
            </div>

            {#each columns as column (column.title)}
                <nav aria-label={column.title}>
                    <p class="text-sm font-medium">{column.title}</p>
                    <ul class="mt-4 flex flex-col gap-2.5 text-sm">
                        {#each column.links as link (link.href + link.label)}
                            <li>
                                <a
                                    href={link.href}
                                    class="text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    {link.label}
                                </a>
                            </li>
                        {/each}
                    </ul>
                </nav>
            {/each}
        </div>

        <div
            class="mt-12 flex flex-col gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
        >
            <p>{copyright}</p>
            {#if socials.length}
                <ul class="flex gap-4">
                    {#each socials as social (social.href + social.label)}
                        <li>
                            <a
                                href={social.href}
                                aria-label={social.label}
                                class="block rounded-sm transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                            >
                                {@render icon(social.icon)}
                            </a>
                        </li>
                    {/each}
                </ul>
            {/if}
        </div>
    </div>
</footer>
