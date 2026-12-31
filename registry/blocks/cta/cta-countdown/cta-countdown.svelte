<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaCountdownProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        until?: string;
        untilLabel?: string;
        timeZone?: string;
        locale?: string;
        daysLabel?: string;
        hoursLabel?: string;
        minutesLabel?: string;
        link?: ActionLink | null;
        endedTitle?: string;
        endedDescription?: string;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { onMount } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Early tickets are on sale',
        description = 'Two days of talks about letters, signs and the people who paint them.',
        until = '2027-12-31T18:00:00Z',
        untilLabel = 'Until',
        timeZone = 'UTC',
        locale = 'en',
        daysLabel = 'days',
        hoursLabel = 'hours',
        minutesLabel = 'minutes',
        link = { label: 'Get an early ticket', href: '#' },
        endedTitle = 'Early tickets are gone',
        endedDescription = 'Regular tickets are on sale until the doors open.',
        effect = 'none',
        class: className,
        ...restProps
    }: CtaCountdownProps = $props();

    let now = $state(Date.now());

    const end = $derived(Date.parse(until));
    const left = $derived(Math.max(0, Math.ceil((end - now) / 60_000)) || 0);

    onMount(() => {
        now = Date.now();

        const timer = setInterval(() => (now = Date.now()), 5000);

        return () => clearInterval(timer);
    });
</script>

{#snippet unit(value: number, label: string)}
    <span class="flex flex-col">
        <span
            class="font-heading text-[clamp(3.5rem,22cqw,16rem)]/[0.9] font-bold tracking-tighter tabular-nums"
        >
            {String(value).padStart(2, '0')}
        </span>
        <span class="mt-2 text-sm font-medium sm:text-xl">{label}</span>
    </span>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="cta-countdown"
    data-ended={left === 0 || undefined}
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="rounded-[calc(var(--radius)*3)] bg-primary p-6 text-primary-foreground sm:p-12"
    >
        <Heading as="h2" class="mb-0 max-w-3xl text-balance text-current">
            {left ? title : endedTitle}
        </Heading>
        {#if left ? description : endedDescription}
            <p class="mt-4 max-w-xl text-pretty">
                {left ? description : endedDescription}
            </p>
        {/if}
        {#if left}
            <div class="@container my-12 sm:my-16">
                <p
                    role="timer"
                    data-tlxk="cta-countdown-timer"
                    class="flex flex-wrap justify-between gap-x-4 gap-y-6"
                >
                    {@render unit(Math.floor(left / 1440), daysLabel)}
                    {@render unit(Math.floor(left / 60) % 24, hoursLabel)}
                    {@render unit(left % 60, minutesLabel)}
                </p>
            </div>
            <div class="flex flex-wrap items-center justify-between gap-6">
                <p>
                    {untilLabel}
                    <time datetime={until} class="font-semibold">
                        {new Intl.DateTimeFormat(locale, {
                            timeZone,
                            day: 'numeric',
                            month: 'long',
                            hour: '2-digit',
                            minute: '2-digit',
                            hourCycle: 'h23',
                            timeZoneName: 'short',
                        }).format(end)}
                    </time>
                </p>
                {#if link}
                    <ActionButton
                        size="lg"
                        href={link.href}
                        variant={link.variant}
                        effect={link.effect ?? effect}
                        class={cn(
                            'rounded-full font-semibold focus-visible:ring-background/60',
                            !link.variant &&
                                'bg-background text-foreground hover:bg-background/90',
                        )}
                    >
                        {link.label}
                    </ActionButton>
                {/if}
            </div>
        {/if}
    </div>
</section>
