<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroTicketDetail = { label: string; value: string };

    export type HeroTicketProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        actions?: Snippet;
        stubLabel?: string;
        details?: HeroTicketDetail[];
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'YourProject Summit 2027',
        title = 'Two days on building calmer software',
        description = 'Talks, workshops and long lunches for people who ship web products. One room, one track, no livestream.',
        primary = { label: 'Get a ticket', href: '#' },
        secondary = { label: 'See the program', href: '#' },
        actions,
        stubLabel = 'Admit one',
        details = [
            { label: 'Date', value: '14–15 May 2027' },
            { label: 'Place', value: 'Harbor Hall, Bergen' },
            { label: 'Seats', value: '400' },
            { label: 'Price', value: 'from €290' },
        ],
        effect = 'none',
        class: className,
        ...restProps
    }: HeroTicketProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-ticket"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        class="grid drop-shadow-[0_24px_48px_rgb(0_0_0/0.16)] [--ticket-radius:1rem] lg:grid-cols-[1fr_20rem]"
    >
        <div
            class="ticket flex flex-col items-start rounded-t-[calc(var(--radius)*3)] bg-primary px-6 py-12 text-primary-foreground [--ticket-y:100%] sm:px-12 sm:py-16 lg:rounded-tr-none lg:rounded-l-[calc(var(--radius)*3)] lg:[mask:radial-gradient(circle_at_100%_0,#0000_var(--ticket-radius),#000_calc(var(--ticket-radius)+0.5px))_top/100%_51%_no-repeat,radial-gradient(circle_at_100%_100%,#0000_var(--ticket-radius),#000_calc(var(--ticket-radius)+0.5px))_bottom/100%_51%_no-repeat]"
        >
            {#if eyebrow}
                <p class="mb-5 text-sm font-medium opacity-85">
                    {eyebrow}
                </p>
            {/if}

            <Heading
                display
                as="h1"
                class="mb-0 max-w-3xl text-balance text-current"
            >
                {title}
            </Heading>

            {#if description}
                <p class="mt-6 max-w-2xl text-pretty opacity-85">
                    {description}
                </p>
            {/if}

            <div class="mt-10 flex flex-wrap gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    <ActionButton size="lg" href={primary.href} {effect}>
                        {primary.label}
                    </ActionButton>
                    {#if secondary}
                        <Button
                            size="lg"
                            href={secondary.href}
                            variant="ghost"
                            class="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        </div>

        <div
            class="ticket flex flex-col gap-8 rounded-b-[calc(var(--radius)*3)] border-t-2 border-dashed border-primary/25 bg-card px-6 py-8 text-card-foreground [--ticket-y:0%] sm:px-12 lg:rounded-bl-none lg:rounded-r-[calc(var(--radius)*3)] lg:border-t-0 lg:border-l-2 lg:px-8 lg:py-12 lg:[mask:radial-gradient(circle_at_0_0,#0000_var(--ticket-radius),#000_calc(var(--ticket-radius)+0.5px))_top/100%_51%_no-repeat,radial-gradient(circle_at_0_100%,#0000_var(--ticket-radius),#000_calc(var(--ticket-radius)+0.5px))_bottom/100%_51%_no-repeat]"
        >
            {#if stubLabel}
                <p class="text-sm font-medium text-muted-foreground">
                    {stubLabel}
                </p>
            {/if}

            <dl class="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-1">
                {#each details as detail (detail.label)}
                    <div>
                        <dt class="text-sm text-muted-foreground">
                            {detail.label}
                        </dt>
                        <dd class="mt-0.5 text-xl font-semibold tracking-tight">
                            {detail.value}
                        </dd>
                    </div>
                {/each}
            </dl>

            <div
                aria-hidden="true"
                class="mt-auto h-12 bg-[repeating-linear-gradient(90deg,currentColor_0_2px,transparent_2px_5px,currentColor_5px_6px,transparent_6px_8px,currentColor_8px_11px,transparent_11px_13px)] opacity-80"
            ></div>
        </div>
    </div>
</section>
