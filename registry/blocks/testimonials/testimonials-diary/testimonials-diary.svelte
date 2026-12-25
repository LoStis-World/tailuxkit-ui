<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TestimonialsDiaryEntry = {
        time: string;
        quote: string;
        figure?: string;
    };

    export type TestimonialsDiaryProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        name?: string;
        role?: string;
        avatar?: string;
        entries?: TestimonialsDiaryEntry[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'One customer, one year',
        title = 'Notes from a greenhouse',
        name = 'Willem de Vries',
        role = 'Grows tomatoes on two hectares',
        avatar,
        entries = [
            {
                time: 'Day 1',
                quote: 'Forty sensors in a box and I was sure I would send them back.',
                figure: '40 sensors',
            },
            {
                time: 'Week 3',
                quote: 'It woke me at four because a vent was stuck. I was annoyed until I saw the thermometer.',
                figure: 'First alarm',
            },
            {
                time: 'Month 5',
                quote: 'I water by what the soil says now, and not by what the calendar says.',
                figure: '30% less water',
            },
            {
                time: 'Month 12',
                quote: 'We went on holiday in July. In twenty years of growing, that was the first time.',
                figure: '10 days off',
            },
        ],
        class: className,
        ...restProps
    }: TestimonialsDiaryProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-diary"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <figure class="grid gap-12 md:grid-cols-[2fr_3fr] md:gap-16">
        <figcaption class="self-start md:sticky md:top-24">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading as="h2" class="mb-0">{title}</Heading>
            <div class="mt-8 flex items-center gap-4">
                {#if avatar}
                    <img
                        src={avatar}
                        alt=""
                        loading="lazy"
                        class="size-14 rounded-full object-cover"
                    />
                {/if}
                <p>
                    <span class="block font-semibold">{name}</span>
                    {#if role}
                        <span class="block text-sm text-muted-foreground">
                            {role}
                        </span>
                    {/if}
                </p>
            </div>
        </figcaption>
        <ol role="list" class="border-l">
            {#each entries as entry (entry.time)}
                <li
                    data-tlxk="testimonials-diary-entry"
                    class="relative pb-12 pl-8 before:absolute before:top-1.5 before:-left-[0.3125rem] before:size-2.5 before:rounded-full before:bg-muted-foreground last:pb-0 last:before:bg-primary last:before:ring-4 last:before:ring-primary/20"
                >
                    <p
                        class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-sm tabular-nums"
                    >
                        <span class="font-semibold">{entry.time}</span>
                        {#if entry.figure}
                            <span class="text-muted-foreground">
                                {entry.figure}
                            </span>
                        {/if}
                    </p>
                    <blockquote class="mt-3 text-xl/relaxed text-pretty">
                        <p>{entry.quote}</p>
                    </blockquote>
                </li>
            {/each}
        </ol>
    </figure>
</section>
