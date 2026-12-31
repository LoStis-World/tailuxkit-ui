<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FooterContactLink = { label: string; href: string };

    export type FooterContactChannel = {
        label: string;
        value: string;
        href?: string;
        detail?: string;
    };

    export type FooterContactProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        channels?: FooterContactChannel[];
        brand?: string;
        logo?: Snippet;
        links?: FooterContactLink[];
        copyright?: string;
        navLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    const linkStyles =
        'rounded-sm bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat wrap-anywhere transition-[background-size,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:bg-size-[100%_1px] hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 motion-reduce:transition-none';

    let {
        ref = $bindable(null),
        title = 'Talk to a person',
        channels = [
            {
                label: 'Visit',
                value: 'Harbor Street 12, Northport',
                href: '#',
                detail: 'Reception is open from 8 am to 6 pm',
            },
            {
                label: 'Call',
                value: '+1 555 0100',
                href: 'tel:+15550100',
                detail: 'We pick up within three rings',
            },
            {
                label: 'Write',
                value: 'hello@example.com',
                href: 'mailto:hello@example.com',
                detail: 'Answered within one working day',
            },
        ],
        brand = 'Northlight',
        logo,
        links = [
            { label: 'Cabins', href: '#' },
            { label: 'Getting here', href: '#' },
            { label: 'Legal notice', href: '#' },
            { label: 'Privacy', href: '#' },
        ],
        copyright = `© ${new Date().getFullYear()} Northlight`,
        navLabel = 'Footer',
        class: className,
        ...restProps
    }: FooterContactProps = $props();
</script>

<footer
    bind:this={ref}
    data-tlxk="footer-contact"
    {...restProps}
    class={cn(className)}
>
    <div class="mx-auto max-w-6xl px-4 pt-20 pb-8 sm:px-6 sm:pt-28">
        <p
            class="font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl"
        >
            {title}
        </p>
        <dl
            data-tlxk="footer-contact-channels"
            class="mt-10 grid gap-1 overflow-clip rounded-[calc(var(--radius)*2.5)] md:grid-cols-3"
        >
            {#each channels as channel (channel.label)}
                <div
                    class="group/channel relative flex flex-col bg-muted p-6 transition-colors duration-500 has-[a:hover]:bg-primary has-[a:hover]:text-primary-foreground motion-reduce:transition-none sm:p-8 md:min-h-60"
                >
                    <dt
                        class="text-sm text-muted-foreground transition-colors duration-500 group-has-[a:hover]/channel:text-primary-foreground motion-reduce:transition-none"
                    >
                        {channel.label}
                    </dt>
                    <dd
                        class="mt-2 font-heading text-xl font-medium text-balance wrap-anywhere"
                    >
                        {#if channel.href}
                            <a
                                href={channel.href}
                                class="outline-none after:absolute after:inset-0 focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50 focus-visible:after:ring-inset"
                            >
                                {channel.value}
                            </a>
                        {:else}
                            {channel.value}
                        {/if}
                    </dd>
                    {#if channel.detail}
                        <dd
                            class="mt-auto pt-8 text-pretty text-muted-foreground transition-colors duration-500 group-has-[a:hover]/channel:text-primary-foreground motion-reduce:transition-none"
                        >
                            {channel.detail}
                        </dd>
                    {/if}
                </div>
            {/each}
        </dl>
        <div
            class="mt-12 flex flex-col gap-4 border-t pt-6 text-muted-foreground sm:flex-row sm:items-center sm:justify-between"
        >
            <p
                class="font-heading text-xl font-semibold tracking-tight text-foreground"
            >
                {#if logo}
                    {@render logo()}
                {:else}
                    {brand}
                {/if}
            </p>
            <nav aria-label={navLabel}>
                <ul role="list" class="flex flex-wrap gap-x-6 gap-y-2">
                    {#each links as item (item.href + item.label)}
                        <li>
                            <a href={item.href} class={linkStyles}>
                                {item.label}
                            </a>
                        </li>
                    {/each}
                </ul>
            </nav>
            <p class="text-sm">{copyright}</p>
        </div>
    </div>
</footer>
