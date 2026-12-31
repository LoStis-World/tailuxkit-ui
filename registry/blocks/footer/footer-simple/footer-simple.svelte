<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterLink = { label: string; href: string };

    export type FooterSimpleProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        name?: string;
        brand?: Snippet;
        links?: FooterLink[];
        copyright?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const linkStyles =
        'rounded-sm bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat wrap-anywhere transition-[background-size,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:bg-size-[100%_1px] hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none';

    let {
        ref = $bindable(null),
        name = 'Northlight',
        brand,
        links = [
            { label: 'Cabins', href: '#' },
            { label: 'Getting here', href: '#' },
            { label: 'Contact', href: '#' },
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
        class: className,
        ...restProps
    }: FooterSimpleProps = $props();
</script>

<footer
    bind:this={ref}
    data-tlxk="footer-simple"
    {...restProps}
    class={cn('border-t', className)}
>
    <div
        class="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:px-6 md:flex-row md:justify-between"
    >
        <a
            href="/"
            class="rounded-sm font-heading text-xl font-semibold tracking-tight outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        {#if links.length}
            <nav aria-label="Footer">
                <ul
                    role="list"
                    class="flex flex-wrap justify-center gap-x-6 gap-y-2"
                >
                    {#each links as link (link.href + link.label)}
                        <li>
                            <a href={link.href} class={linkStyles}>
                                {link.label}
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>
        {/if}

        <p class="text-sm text-muted-foreground">{copyright}</p>
    </div>
</footer>
