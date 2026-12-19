<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesIndexGroup = {
        discipline: string;
        services: { name: string; href?: string }[];
    };

    export type ServicesIndexProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        groups?: ServicesIndexGroup[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Index',
        title = 'Everything we do, on one page',
        description = 'Pick one thing or several. Every service can be booked on its own.',
        groups = [
            {
                discipline: 'Strategy',
                services: [
                    { name: 'Customer interviews', href: '#' },
                    { name: 'Positioning', href: '#' },
                    { name: 'Naming', href: '#' },
                    { name: 'Workshops', href: '#' },
                ],
            },
            {
                discipline: 'Design',
                services: [
                    { name: 'Logo and identity', href: '#' },
                    { name: 'Brand guides', href: '#' },
                    { name: 'Packaging', href: '#' },
                    { name: 'Signage', href: '#' },
                    { name: 'Illustration', href: '#' },
                ],
            },
            {
                discipline: 'Digital',
                services: [
                    { name: 'Websites', href: '#' },
                    { name: 'Design systems', href: '#' },
                    { name: 'Shops', href: '#' },
                    { name: 'Content management', href: '#' },
                ],
            },
        ],
        class: className,
        ...restProps
    }: ServicesIndexProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="services-index"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-14 grid gap-4 md:grid-cols-2 md:items-end">
        <div>
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
        </div>
        {#if description}
            <p class="text-lg text-pretty text-muted-foreground md:text-end">
                {description}
            </p>
        {/if}
    </div>
    <div class="grid gap-12 md:grid-cols-3 md:gap-8">
        {#each groups as group (group.discipline)}
            <div data-tlxk="services-index-group">
                <Heading
                    as="h3"
                    class="mb-0 flex items-baseline justify-between border-b-2 border-foreground pb-3 text-sm font-semibold tracking-wide uppercase"
                >
                    {group.discipline}
                    <span
                        class="text-xs font-normal text-muted-foreground tabular-nums"
                    >
                        {String(group.services.length).padStart(2, '0')}
                    </span>
                </Heading>
                <ul role="list">
                    {#each group.services as service (service.name)}
                        <li class="border-b">
                            {#if service.href}
                                <a
                                    href={service.href}
                                    class="group flex items-center justify-between gap-4 py-3 text-xl font-medium tracking-tight outline-none hover:text-[var(--primary-text,var(--primary))] focus-visible:ring-[3px] focus-visible:ring-ring/50"
                                >
                                    {service.name}
                                    <svg
                                        aria-hidden="true"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        stroke-width="1.5"
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        class="size-4 shrink-0 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
                                    >
                                        <path d="M5 12h14M13 6l6 6-6 6" />
                                    </svg>
                                </a>
                            {:else}
                                <span
                                    class="block py-3 text-xl font-medium tracking-tight"
                                >
                                    {service.name}
                                </span>
                            {/if}
                        </li>
                    {/each}
                </ul>
            </div>
        {/each}
    </div>
</section>
