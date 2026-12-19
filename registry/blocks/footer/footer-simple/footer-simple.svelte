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

    let {
        ref = $bindable(null),
        name = 'YourProject',
        brand,
        links = [
            { label: 'Pricing', href: '#' },
            { label: 'Docs', href: '#' },
            { label: 'Contact', href: '#' },
            { label: 'Privacy', href: '#' },
            { label: 'Terms', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} YourProject`,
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
        class="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-8 text-sm sm:px-6 md:flex-row md:justify-between"
    >
        <a href="/" class="text-base font-semibold">
            {#if brand}
                {@render brand()}
            {:else}
                {name}
            {/if}
        </a>

        {#if links.length}
            <nav aria-label="Footer">
                <ul class="flex flex-wrap justify-center gap-x-6 gap-y-2">
                    {#each links as link (link.href + link.label)}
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
        {/if}

        <p class="text-muted-foreground">{copyright}</p>
    </div>
</footer>
