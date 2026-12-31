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
        {
            title: 'Legal',
            links: [
                { label: 'Privacy', href: '#' },
                { label: 'Terms', href: '#' },
                { label: 'Cookies', href: '#' },
            ],
        },
    ];

    let {
        ref = $bindable(null),
        brand,
        title = 'Wake up by the water',
        description = 'Every cabin has its own stove, its own pier and nobody next door.',
        action = { label: 'Book a cabin', href: '#' },
        tagline = 'Nine cabins by the fjord, open all year.',
        rating = '4.9 from 640 guests',
        columns = defaultColumns,
        socials = [
            { label: 'X', href: '#', icon: 'x' },
            { label: 'Instagram', href: '#', icon: 'instagram' },
            { label: 'LinkedIn', href: '#', icon: 'linkedin' },
            { label: 'YouTube', href: '#', icon: 'youtube' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
        effect = 'none',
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
    class={cn('px-4 pb-4 sm:px-6 sm:pb-6', className)}
>
    <div
        class="mx-auto grid max-w-6xl gap-1 overflow-clip rounded-[calc(var(--radius)*2.5)]"
    >
        {#if title || action}
            <div
                class="flex flex-col items-start gap-10 bg-muted px-6 py-12 sm:p-14 lg:flex-row lg:items-end lg:justify-between lg:p-16"
            >
                <div>
                    {#if title}
                        <p
                            class="max-w-2xl font-heading text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
                        >
                            {title}
                        </p>
                    {/if}
                    {#if description}
                        <p
                            class="mt-5 max-w-md text-pretty text-muted-foreground"
                        >
                            {description}
                        </p>
                    {/if}
                </div>
                <div class="flex shrink-0 flex-col items-start gap-4">
                    {#if rating}
                        <p class="flex items-center gap-2.5 text-sm">
                            <svg
                                viewBox="0 0 100 20"
                                fill="currentColor"
                                aria-hidden="true"
                                class="h-4 text-primary"
                            >
                                {#each [0, 1, 2, 3, 4] as star (star)}
                                    <path
                                        transform="translate({star * 20})"
                                        d="m10 1.8 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z"
                                    />
                                {/each}
                            </svg>
                            {rating}
                        </p>
                    {/if}
                    {#if action}
                        <ActionButton size="lg" href={action.href} {effect}>
                            {action.label}
                        </ActionButton>
                    {/if}
                </div>
            </div>
        {/if}

        <div class="bg-muted px-6 pt-12 pb-6 sm:px-14 lg:px-16 lg:pt-16">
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
                            Northlight
                        {/if}
                    </a>
                    {#if tagline}
                        <p class="mt-3 text-pretty text-muted-foreground">
                            {tagline}
                        </p>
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
                class="mt-14 flex flex-col-reverse gap-4 border-t pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
            >
                <p>{copyright}</p>
                {#if socials.length}
                    <ul role="list" class="-mx-3 flex">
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
        </div>
    </div>
</footer>
