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
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const defaultColumns: FooterColumn[] = [
        {
            title: 'Product',
            links: [
                { label: 'Features', href: '#' },
                { label: 'Pricing', href: '#' },
                { label: 'Integrations', href: '#' },
                { label: 'Changelog', href: '#' },
            ],
        },
        {
            title: 'Resources',
            links: [
                { label: 'Docs', href: '#' },
                { label: 'Guides', href: '#' },
                { label: 'Blog', href: '#' },
                { label: 'Support', href: '#' },
            ],
        },
        {
            title: 'Company',
            links: [
                { label: 'About', href: '#' },
                { label: 'Jobs', href: '#' },
                { label: 'Contact', href: '#' },
            ],
        },
    ];

    let {
        ref = $bindable(null),
        brand,
        tagline = 'Charts your whole team can read. Paste a spreadsheet, get a chart you can share in a minute.',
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
        copyright = `© ${new Date().getFullYear()} Graphwell`,
        wordmark = 'Graphwell',
        cta = {
            title: 'Ready to turn your data into charts?',
            description: 'Start free. No card, no setup call.',
            link: { label: 'Start for free', href: '#' },
        },
        class: className,
        ...restProps
    }: FooterCardProps = $props();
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
    data-tlxk="footer-card"
    {...restProps}
    class={cn('overflow-clip px-4 pt-4 sm:px-6', className)}
>
    {#if cta}
        <div
            class="relative isolate mx-auto max-w-6xl overflow-clip rounded-3xl bg-foreground px-6 py-16 text-center text-background sm:py-20"
        >
            <div
                aria-hidden="true"
                class="absolute inset-x-0 top-0 -z-1 h-full bg-[radial-gradient(60%_70%_at_50%_0%,color-mix(in_oklab,var(--background)_28%,transparent),transparent)]"
            ></div>
            <p
                class="font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl"
            >
                {cta.title}
            </p>
            {#if cta.description}
                <p class="mx-auto mt-3 max-w-md text-pretty text-background/70">
                    {cta.description}
                </p>
            {/if}
            <a
                href={cta.link.href}
                class="mt-8 inline-flex h-10 items-center rounded-lg bg-background px-5 text-sm font-medium text-foreground transition-colors outline-none hover:bg-background/90 focus-visible:ring-[3px] focus-visible:ring-background/50"
            >
                {cta.link.label}
            </a>
        </div>
    {/if}

    <div
        class="relative z-1 mx-auto mt-6 max-w-6xl rounded-3xl border bg-card p-8 text-card-foreground shadow-xl sm:p-12"
    >
        <div class="grid grid-cols-2 gap-10 lg:grid-cols-[1.6fr_repeat(3,1fr)]">
            <div class="col-span-full max-w-sm lg:col-span-1">
                <a href="/" class="text-lg font-semibold">
                    {#if brand}
                        {@render brand()}
                    {:else}
                        {wordmark || 'YourProject'}
                    {/if}
                </a>
                {#if tagline}
                    <p class="mt-3 text-sm text-pretty text-muted-foreground">
                        {tagline}
                    </p>
                {/if}
                {#if socials.length}
                    <ul class="mt-6 flex gap-2">
                        {#each socials as social (social.href + social.label)}
                            <li>
                                <a
                                    href={social.href}
                                    aria-label={social.label}
                                    class="grid size-9 place-items-center rounded-full border text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                >
                                    {@render icon(social.icon)}
                                </a>
                            </li>
                        {/each}
                    </ul>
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
            {#if legal.length}
                <nav aria-label="Legal">
                    <ul class="flex flex-wrap gap-x-6 gap-y-2">
                        {#each legal as link (link.href + link.label)}
                            <li>
                                <a
                                    href={link.href}
                                    class="underline underline-offset-4 transition-colors hover:text-foreground"
                                >
                                    {link.label}
                                </a>
                            </li>
                        {/each}
                    </ul>
                </nav>
            {/if}
        </div>
    </div>

    {#if wordmark}
        <p
            aria-hidden="true"
            class="pointer-events-none -mt-[0.35em] -mb-[0.22em] text-center font-heading text-[clamp(4.5rem,19vw,15rem)] leading-none font-bold tracking-tighter whitespace-nowrap text-foreground/[0.06] select-none"
        >
            {wordmark}
        </p>
    {/if}
</footer>
