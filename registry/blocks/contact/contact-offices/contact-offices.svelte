<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactOffice = {
        city: string;
        address: string[];
        hours?: string;
        phone?: string;
        email?: string;
    };

    export type ContactOfficesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        offices?: ContactOffice[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Visit us',
        title = 'Three studios, one team',
        description = 'Drop by for a coffee and a look at the work. Please book a time so someone is there.',
        offices = [
            {
                city: 'Rotterdam',
                address: ['12 Harbour Street', '3011 Rotterdam'],
                hours: 'Mon to Fri, 9:00 to 17:00',
                phone: '+1 555 0100',
                email: 'rotterdam@example.com',
            },
            {
                city: 'Lisbon',
                address: ['Rua do Sol 48', '1100-000 Lisbon'],
                hours: 'Mon to Thu, 10:00 to 18:00',
                phone: '+1 555 0101',
                email: 'lisbon@example.com',
            },
            {
                city: 'Bergen',
                address: ['Strandkaien 7', '5013 Bergen'],
                hours: 'Tue to Fri, 9:00 to 16:00',
                phone: '+1 555 0102',
                email: 'bergen@example.com',
            },
        ],
        class: className,
        ...restProps
    }: ContactOfficesProps = $props();

    const link =
        'rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50';
</script>

<section
    bind:this={ref}
    data-tlxk="contact-offices"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-12 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul role="list" class="grid gap-x-8 gap-y-12 md:grid-cols-3">
        {#each offices as office (office.city)}
            <li class="border-t-2 border-primary pt-6">
                <Heading as="h3" class="mb-4 text-2xl/snug">
                    {office.city}
                </Heading>
                <address
                    class="flex flex-col gap-4 text-muted-foreground not-italic"
                >
                    <p>
                        {#each office.address as line, i (i)}
                            {line}{#if i < office.address.length - 1}<br />{/if}
                        {/each}
                    </p>
                    {#if office.hours}
                        <p>{office.hours}</p>
                    {/if}
                    {#if office.phone || office.email}
                        <p class="flex flex-col gap-1 text-foreground">
                            {#if office.phone}
                                <a
                                    href="tel:{office.phone.replace(
                                        /[^\d+]/g,
                                        '',
                                    )}"
                                    class={link}
                                >
                                    {office.phone}
                                </a>
                            {/if}
                            {#if office.email}
                                <a href="mailto:{office.email}" class={link}>
                                    {office.email}
                                </a>
                            {/if}
                        </p>
                    {/if}
                </address>
            </li>
        {/each}
    </ul>
</section>
