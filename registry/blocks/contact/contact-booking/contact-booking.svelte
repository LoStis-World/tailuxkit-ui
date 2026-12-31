<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactBookingDay = {
        value: string;
        weekday: string;
        date: string;
        taken?: string[];
    };

    export type ContactBookingProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        facts?: string[];
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        errors?: Partial<Record<'slot' | 'email', string>>;
        processing?: boolean;
        slotLabel?: string;
        days?: ContactBookingDay[];
        times?: string[];
        value?: string;
        emailLabel?: string;
        submitLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import * as Field from '@/components/ui/field';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Book a call',
        title = 'Thirty minutes, no slides',
        description = 'Pick a time that suits you. We talk about your project, and you leave with a rough plan and a price range.',
        facts = ['30 minutes', 'Video call', 'Free'],
        action = '#',
        method = 'post',
        onsubmit,
        errors = {},
        processing = false,
        slotLabel = 'March 8 to 12, times in CET',
        days = [
            {
                value: '2027-03-08',
                weekday: 'Mon',
                date: '8',
                taken: ['09:00', '10:30', '13:00'],
            },
            {
                value: '2027-03-09',
                weekday: 'Tue',
                date: '9',
                taken: ['14:30'],
            },
            {
                value: '2027-03-10',
                weekday: 'Wed',
                date: '10',
                taken: ['09:00', '16:00'],
            },
            { value: '2027-03-11', weekday: 'Thu', date: '11' },
            {
                value: '2027-03-12',
                weekday: 'Fri',
                date: '12',
                taken: ['13:00', '14:30', '16:00'],
            },
        ],
        times = ['09:00', '10:30', '13:00', '14:30', '16:00'],
        value = '2027-03-09T10:30',
        emailLabel = 'Your email',
        submitLabel = 'Book the call',
        class: className,
        ...restProps
    }: ContactBookingProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="contact-booking"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16',
        className,
    )}
>
    <div class="flex flex-col justify-between gap-8">
        <div>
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
        {#if facts.length}
            <ul
                role="list"
                class="flex flex-wrap gap-x-6 border-y py-3 lg:block lg:divide-y lg:py-0"
            >
                {#each facts as fact, i (i)}
                    <li class="lg:py-3">{fact}</li>
                {/each}
            </ul>
        {/if}
    </div>

    <form
        {action}
        {method}
        {onsubmit}
        class="rounded-[calc(var(--radius)*2.5)] bg-muted p-4 sm:p-8"
    >
        <fieldset
            aria-describedby={errors.slot ? `${uid}-slot-error` : undefined}
            class="relative isolate [anchor-scope:--contact-booking] before:pointer-events-none before:absolute before:top-[anchor(--contact-booking_top,0px)] before:left-[anchor(--contact-booking_left,0px)] before:z-1 before:hidden before:h-[anchor-size(--contact-booking_height,0px)] before:w-[anchor-size(--contact-booking_width,0px)] before:rounded-[calc(var(--radius)*1.2)] before:bg-primary supports-[anchor-scope:--a]:has-checked:before:block motion-safe:before:transition-[top,left] motion-safe:before:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
        >
            <legend class="mb-6 px-1 font-medium">{slotLabel}</legend>
            <div
                style:--days={days.length}
                class="grid grid-cols-[repeat(var(--days),minmax(0,1fr))] gap-1.5 sm:gap-2"
            >
                {#each days as day (day.value)}
                    <div
                        data-tlxk="contact-booking-day"
                        class="group/day flex flex-col gap-1.5 sm:gap-2"
                    >
                        <p
                            aria-hidden="true"
                            class="mb-2 text-center text-muted-foreground transition-colors duration-300 group-has-checked/day:text-foreground"
                        >
                            <span class="block text-sm">{day.weekday}</span>
                            <span
                                class="font-heading text-2xl font-semibold tabular-nums"
                            >
                                {day.date}
                            </span>
                        </p>
                        {#each times as time (time)}
                            <label
                                data-tlxk="contact-booking-slot"
                                class="relative flex h-12 cursor-pointer items-center justify-center rounded-[calc(var(--radius)*1.2)] bg-background text-sm font-medium tabular-nums transition-colors duration-300 not-supports-[anchor-scope:--a]:has-checked:bg-primary hover:not-has-checked:not-has-disabled:bg-primary/15 has-checked:text-primary-foreground has-checked:[anchor-name:--contact-booking] has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 has-disabled:cursor-not-allowed has-disabled:bg-transparent has-disabled:font-normal has-disabled:text-muted-foreground has-disabled:line-through sm:h-14 sm:text-base"
                            >
                                <input
                                    type="radio"
                                    name="slot"
                                    value="{day.value}T{time}"
                                    checked={value === `${day.value}T${time}`}
                                    disabled={day.taken?.includes(time)}
                                    required
                                    class="sr-only"
                                />
                                <span class="sr-only">
                                    {day.weekday}
                                    {day.date},
                                </span>
                                <span class="relative z-2">{time}</span>
                            </label>
                        {/each}
                    </div>
                {/each}
            </div>
            <Field.Error
                id="{uid}-slot-error"
                errors={errors.slot ? [{ message: errors.slot }] : undefined}
                class="mt-3 px-1"
            />
        </fieldset>
        <Field.Field
            data-invalid={errors.email ? true : undefined}
            class="mt-8 gap-2"
        >
            <Field.Label for="{uid}-email" class="px-1">
                {emailLabel}
            </Field.Label>
            <div class="flex flex-col gap-3 sm:flex-row">
                <Input
                    id="{uid}-email"
                    type="email"
                    name="email"
                    autocomplete="email"
                    required
                    aria-invalid={errors.email ? 'true' : undefined}
                    aria-describedby={errors.email
                        ? `${uid}-email-error`
                        : undefined}
                    class="bg-background dark:bg-background"
                />
                <Button type="submit" disabled={processing}>
                    {submitLabel}
                </Button>
            </div>
            <Field.Error
                id="{uid}-email-error"
                errors={errors.email ? [{ message: errors.email }] : undefined}
            />
        </Field.Field>
    </form>
</section>
