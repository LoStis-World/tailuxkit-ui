<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroSplitCard = {
        title: string;
        text?: string;
        link?: HeroLink;
    };

    export type HeroSplitProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        reverse?: boolean;
        card?: HeroSplitCard | null;
        shape?: 'none' | 'blob' | 'arch';
        actions?: Snippet;
        media?: Snippet;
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
        eyebrow = 'For small studios',
        title = 'Every booking in one calendar',
        description = 'YourProject collects requests from your website, email and phone, shows them next to your free slots and confirms the ones you accept.',
        primary = { label: 'Start free trial', href: '#' },
        secondary = { label: 'See how it works', href: '#' },
        reverse = false,
        card,
        shape = 'none',
        actions,
        media,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroSplitProps = $props();

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
    const sources = [
        { name: 'Website', color: 'bg-primary text-primary-foreground' },
        { name: 'Email', color: 'bg-foreground text-background' },
        {
            name: 'Phone',
            color: 'bg-[color-mix(in_oklab,var(--primary)_20%,var(--card))] text-foreground dark:bg-[color-mix(in_oklab,var(--primary)_45%,var(--card))]',
        },
    ];
    const bookings = [
        { day: 1, start: 1, length: 2, source: 0, time: '9:00' },
        { day: 1, start: 5, length: 2, source: 2, time: '13:00' },
        { day: 2, start: 2, length: 3, source: 1, time: '10:00' },
        { day: 2, start: 7, length: 2, source: 0, time: '15:00' },
        { day: 3, start: 4, length: 2, source: 2, time: '12:00' },
        { day: 3, start: 1, length: 2, source: 0, time: '9:00' },
        { day: 4, start: 3, length: 3, source: 0, time: '11:00' },
        { day: 4, start: 7, length: 2, source: 1, time: '15:00' },
        { day: 5, start: 1, length: 1, source: 2, time: '9:00' },
        { day: 5, start: 5, length: 3, source: 0, time: '13:00' },
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="hero-split"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-7xl grid-cols-[var(--tracks,none)] items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[var(--tracks,repeat(2,minmax(0,1fr)))] lg:gap-16',
        className,
    )}
>
    <div
        data-area="text"
        class={cn(
            'flex flex-col items-start lg:justify-center lg:self-stretch',
            reverse && 'lg:order-last',
        )}
    >
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}

        <Heading display as="h1" class="mb-0 text-balance">
            {title}
        </Heading>

        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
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
                    <Button size="lg" href={secondary.href} variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    <div data-area="picture" class="relative">
        <div
            data-frame
            data-shape={shape}
            class="group/shape data-[shape=arch]:aspect-4/5 data-[shape=arch]:overflow-clip data-[shape=arch]:rounded-t-full data-[shape=arch]:*:size-full data-[shape=arch]:*:object-cover data-[shape=blob]:aspect-square data-[shape=blob]:overflow-clip data-[shape=blob]:rounded-[58%_42%_52%_48%/46%_56%_44%_54%] data-[shape=blob]:*:size-full data-[shape=blob]:*:object-cover"
        >
            {#if media}
                {@render media()}
            {:else}
                <div
                    aria-hidden="true"
                    class="flex aspect-4/5 flex-col rounded-[calc(var(--radius)*3)] border bg-card p-4 text-card-foreground group-data-[shape=arch]/shape:rounded-none group-data-[shape=arch]/shape:border-0 group-data-[shape=blob]/shape:rounded-none group-data-[shape=blob]/shape:border-0 sm:aspect-square sm:p-6"
                >
                    <div
                        class="grid grid-cols-5 gap-1.5 pb-3 text-sm text-muted-foreground sm:gap-2"
                    >
                        {#each days as day (day)}
                            <span>{day}</span>
                        {/each}
                    </div>
                    <div
                        class="grid min-h-0 flex-1 grid-cols-5 grid-rows-8 gap-x-1.5 gap-y-1.5 border-b bg-[linear-gradient(var(--border)_1px,transparent_1px)] bg-[size:100%_calc(100%/8)] py-0.75 sm:gap-x-2"
                    >
                        {#each bookings as booking, i (i)}
                            <span
                                style:grid-column={booking.day}
                                style:grid-row="{booking.start} / span {booking.length}"
                                style:transition-delay="{250 + i * 90}ms"
                                class={cn(
                                    'min-h-0 overflow-clip rounded-[calc(var(--radius)*0.9)] p-1.5 text-xs font-medium tabular-nums transition-[opacity,translate,scale] duration-900 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:p-2.5 sm:text-sm starting:-translate-y-10 starting:scale-90 starting:opacity-0',
                                    sources[booking.source].color,
                                )}
                            >
                                {booking.time}
                            </span>
                        {/each}
                    </div>
                    <div
                        class="flex flex-wrap order-first gap-x-6 gap-y-2 border-b pb-4 mb-4 text-sm"
                    >
                        {#each sources as source (source.name)}
                            <span class="flex items-center gap-2">
                                <span
                                    class={cn(
                                        'size-3 rounded-full',
                                        source.color,
                                    )}
                                ></span>
                                {source.name}
                            </span>
                        {/each}
                    </div>
                </div>
            {/if}
        </div>

        {#if card?.title}
            <div
                class="absolute -bottom-8 left-3 w-[min(17rem,80%)] -rotate-3 rounded-[calc(var(--radius)*2)] border bg-card p-5 text-card-foreground shadow-lg motion-safe:transition-transform motion-safe:duration-600 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] has-focus-visible:rotate-0 hover:rotate-0 sm:-left-6"
            >
                <p
                    class="flex items-center gap-2 font-semibold before:size-2 before:shrink-0 before:rounded-full before:bg-primary"
                >
                    {card.title}
                </p>
                {#if card.text}
                    <p class="mt-1 text-pretty text-muted-foreground">
                        {card.text}
                    </p>
                {/if}
                {#if card.link}
                    <a
                        href={card.link.href}
                        class="mt-3 inline-block rounded-sm text-sm font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {card.link.label}
                    </a>
                {/if}
            </div>
        {/if}
    </div>
</section>
