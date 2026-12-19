<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactBookingDay = {
        value: string;
        weekday: string;
        date: string;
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
        errors?: Partial<Record<'day' | 'time' | 'email', string>>;
        processing?: boolean;
        dayLabel?: string;
        days?: ContactBookingDay[];
        timeLabel?: string;
        times?: string[];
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
        dayLabel = 'Day',
        days = [
            { value: '2027-03-08', weekday: 'Mon', date: '8' },
            { value: '2027-03-09', weekday: 'Tue', date: '9' },
            { value: '2027-03-10', weekday: 'Wed', date: '10' },
            { value: '2027-03-11', weekday: 'Thu', date: '11' },
            { value: '2027-03-12', weekday: 'Fri', date: '12' },
        ],
        timeLabel = 'Time (CET)',
        times = ['09:00', '10:30', '13:00', '14:30', '16:00'],
        emailLabel = 'Your email',
        submitLabel = 'Book the call',
        class: className,
        ...restProps
    }: ContactBookingProps = $props();

    const uid = $props.id();

    const chip =
        'cursor-pointer rounded-[calc(var(--radius)*1.25)] border text-center transition-colors hover:border-foreground/40 [:checked+&]:border-primary [:checked+&]:bg-primary [:checked+&]:text-primary-foreground [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50';
</script>

{#snippet fieldError(name: 'day' | 'time' | 'email')}
    <Field.Error
        id="{uid}-{name}-error"
        errors={errors[name] ? [{ message: errors[name] }] : undefined}
    />
{/snippet}

<section
    bind:this={ref}
    data-tlxk="contact-booking"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16',
        className,
    )}
>
    <div class="lg:sticky lg:top-24 lg:self-start">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        {#if facts.length}
            <ul role="list" class="mt-8 flex flex-wrap gap-2">
                {#each facts as fact (fact)}
                    <li class="rounded-full bg-muted px-3 py-1 text-sm">
                        {fact}
                    </li>
                {/each}
            </ul>
        {/if}
    </div>

    <form
        {action}
        {method}
        {onsubmit}
        class="flex flex-col gap-6 rounded-3xl border bg-card p-6 text-card-foreground sm:p-8"
    >
        <fieldset
            aria-describedby={errors.day ? `${uid}-day-error` : undefined}
        >
            <legend class="mb-3 text-sm font-medium">{dayLabel}</legend>
            <div class="grid grid-cols-5 gap-2">
                {#each days as day, i (day.value)}
                    <input
                        type="radio"
                        name="day"
                        id="{uid}-day-{i}"
                        value={day.value}
                        required
                        class="sr-only"
                    />
                    <label
                        for="{uid}-day-{i}"
                        class={cn(chip, 'flex flex-col py-2.5')}
                    >
                        <span class="text-xs opacity-75">{day.weekday}</span>
                        <span class="text-xl font-semibold tabular-nums">
                            {day.date}
                        </span>
                    </label>
                {/each}
            </div>
            {@render fieldError('day')}
        </fieldset>
        <fieldset
            aria-describedby={errors.time ? `${uid}-time-error` : undefined}
        >
            <legend class="mb-3 text-sm font-medium">{timeLabel}</legend>
            <div class="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {#each times as time, i (time)}
                    <input
                        type="radio"
                        name="time"
                        id="{uid}-time-{i}"
                        value={time}
                        required
                        class="sr-only"
                    />
                    <label
                        for="{uid}-time-{i}"
                        class={cn(
                            chip,
                            'py-2 text-sm font-medium tabular-nums',
                        )}
                    >
                        {time}
                    </label>
                {/each}
            </div>
            {@render fieldError('time')}
        </fieldset>
        <Field.Field
            data-invalid={errors.email ? true : undefined}
            class="gap-2"
        >
            <Field.Label for="{uid}-email">{emailLabel}</Field.Label>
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
                class="h-10"
            />
            {@render fieldError('email')}
        </Field.Field>
        <Button
            type="submit"
            size="lg"
            disabled={processing}
            class="self-start"
        >
            {submitLabel}
        </Button>
    </form>
</section>
