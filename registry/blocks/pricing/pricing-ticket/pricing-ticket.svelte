<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PricingTicketItem = {
        name: string;
        price: string;
        admits: string;
        features: string[];
        linkLabel: string;
        href: string;
    };

    export type PricingTicketProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        tickets?: PricingTicketItem[];
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Tickets for the museum of small machines',
        description = 'Every ticket includes the workshop floor, where you may touch everything.',
        tickets = [
            {
                name: 'Day',
                price: '€12',
                admits: 'Admits one',
                features: ['Valid on any one day', 'Coat check included'],
                linkLabel: 'Get a day ticket',
                href: '#',
            },
            {
                name: 'Family',
                price: '€28',
                admits: 'Admits five',
                features: ['Two adults, three children', 'Wind-up toy to keep'],
                linkLabel: 'Get a family ticket',
                href: '#',
            },
            {
                name: 'Year',
                price: '€45',
                admits: 'Admits one, all year',
                features: ['As often as you like', 'Evening openings'],
                linkLabel: 'Get a year ticket',
                href: '#',
            },
        ],
        note = 'Free on the first Sunday of the month.',
        class: className,
        ...restProps
    }: PricingTicketProps = $props();

    const tones = [
        'bg-primary text-primary-foreground',
        'bg-foreground text-background',
        'bg-secondary text-secondary-foreground',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="pricing-ticket"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-12 text-center">
        <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
        {#if description}
            <p
                class="mx-auto mt-4 max-w-xl text-lg text-balance text-muted-foreground"
            >
                {description}
            </p>
        {/if}
    </div>
    <ul
        role="list"
        class="mx-auto grid max-w-sm gap-8 md:max-w-none md:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))] md:gap-6"
    >
        {#each tickets as ticket, i (ticket.name)}
            <li
                data-tlxk="pricing-ticket-item"
                class="group flex flex-col drop-shadow-[0_12px_24px_rgb(0_0_0/0.12)]"
            >
                <div
                    class={cn(
                        'ticket flex grow flex-col rounded-t-[calc(var(--radius)*2)] p-6 [--ticket-y:100%] sm:p-8',
                        tones[i % tones.length],
                    )}
                >
                    <div class="flex items-baseline justify-between gap-4">
                        <Heading
                            as="h3"
                            class="mb-0 text-xl font-semibold text-current"
                        >
                            {ticket.name}
                        </Heading>
                        <p class="text-end text-sm">{ticket.admits}</p>
                    </div>
                    <p
                        class="my-10 text-center font-heading text-8xl font-bold tracking-tighter tabular-nums"
                    >
                        {ticket.price}
                    </p>
                    <ul role="list" class="mt-auto grid gap-1 text-center">
                        {#each ticket.features as feature (feature)}
                            <li>{feature}</li>
                        {/each}
                    </ul>
                </div>
                <a
                    data-tlxk="pricing-ticket-stub"
                    href={ticket.href}
                    class={cn(
                        'ticket flex origin-top-left items-center justify-between gap-4 rounded-b-[calc(var(--radius)*2)] border-t-2 border-dashed border-current/40 p-6 font-semibold underline-offset-4 outline-none [--ticket-y:0%] focus-visible:underline focus-visible:decoration-2 sm:px-8 motion-safe:transition-[translate,rotate] motion-safe:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] motion-safe:focus-visible:translate-y-2 motion-safe:focus-visible:rotate-3 motion-safe:hover:translate-y-2 motion-safe:hover:rotate-3',
                        tones[i % tones.length],
                    )}
                >
                    {ticket.linkLabel}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="size-5 shrink-0 rtl:-scale-x-100"
                    >
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                </a>
            </li>
        {/each}
    </ul>
    {#if note}
        <p class="mt-10 text-center text-sm text-muted-foreground">{note}</p>
    {/if}
</section>
