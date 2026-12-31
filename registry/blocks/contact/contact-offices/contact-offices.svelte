<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactOffice = {
        city: string;
        address: string[];
        hours?: string;
        timeZone?: string;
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
        timeLabel?: string;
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
                address: ['12 Harbor Street', '3011 Rotterdam'],
                hours: 'Mon to Fri, 9:00 to 17:00',
                timeZone: 'Europe/Amsterdam',
                phone: '+1 555 0100',
                email: 'rotterdam@example.com',
            },
            {
                city: 'Lisbon',
                address: ['Rua do Sol 48', '1100-000 Lisbon'],
                hours: 'Mon to Thu, 10:00 to 18:00',
                timeZone: 'Europe/Lisbon',
                phone: '+1 555 0101',
                email: 'lisbon@example.com',
            },
            {
                city: 'Bergen',
                address: ['Strandkaien 7', '5013 Bergen'],
                hours: 'Tue to Fri, 9:00 to 16:00',
                timeZone: 'Europe/Oslo',
                phone: '+1 555 0102',
                email: 'bergen@example.com',
            },
        ],
        timeLabel = 'Local time',
        class: className,
        ...restProps
    }: ContactOfficesProps = $props();

    let now = $state.raw<Date | null>(null);

    function clock() {
        now = new Date();
        const timer = setInterval(() => (now = new Date()), 10_000);

        return () => clearInterval(timer);
    }

    const link =
        'w-fit rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50';
</script>

<section
    bind:this={ref}
    data-tlxk="contact-offices"
    {@attach clock}
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul role="list" class="mt-12 border-b sm:mt-16">
        {#each offices as office, i (i)}
            <li
                data-tlxk="contact-offices-office"
                class="grid gap-x-8 gap-y-4 border-t py-8 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.3fr)_repeat(3,minmax(0,1fr))]"
            >
                <Heading as="h3" class="mb-0 sm:col-span-3 lg:col-span-1">
                    {office.city}
                </Heading>
                <address class="contents not-italic">
                    <p class="text-muted-foreground lg:pt-1.5">
                        {#each office.address as line, l (l)}
                            <span class="block">{line}</span>
                        {/each}
                    </p>
                    <div class="lg:pt-1.5">
                        {#if office.hours}
                            <p class="text-muted-foreground">{office.hours}</p>
                        {/if}
                        {#if office.timeZone}
                            <p
                                class={cn(
                                    'transition-opacity duration-500 tabular-nums',
                                    !now && 'opacity-0',
                                )}
                            >
                                {#if now}
                                    {timeLabel}
                                    {now.toLocaleTimeString('en-GB', {
                                        hour: '2-digit',
                                        minute: '2-digit',
                                        timeZone: office.timeZone,
                                    })}
                                {:else}
                                    &nbsp;
                                {/if}
                            </p>
                        {/if}
                    </div>
                    {#if office.phone || office.email}
                        <p class="flex flex-col font-medium lg:pt-1.5">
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
                                <a
                                    href="mailto:{office.email}"
                                    class="{link} [overflow-wrap:anywhere]"
                                >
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
