<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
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
        avatar?: PictureSource;
        entries?: TestimonialsDiaryEntry[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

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
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <figure
        class="grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-20"
    >
        <figcaption class="self-start md:sticky md:top-24">
            {#if eyebrow}
                <p class="mb-4 text-sm font-medium text-muted-foreground">
                    {eyebrow}
                </p>
            {/if}
            <Heading display as="h2" class="mb-0 text-balance">
                {title}
            </Heading>
            <div class="mt-8 flex items-center gap-4">
                {#if avatar}
                    <Picture
                        sizes="3.5rem"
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
        <ol
            role="list"
            class="view-track relative before:absolute before:inset-y-1.5 before:left-0 before:w-px before:bg-border after:absolute after:inset-y-1.5 after:left-0 after:w-px after:origin-top after:bg-primary after:view-steps after:[--scale-from:1_0] after:[--scale-to:1] after:[--view-edge:cover] after:[--view-from:0.2] after:[--view-steps:view-scale] after:[--view-to:0.62]"
        >
            {#each entries as entry (entry.time)}
                <li
                    data-tlxk="testimonials-diary-entry"
                    class="view-track relative pb-14 pl-9 before:absolute before:top-1.5 before:-left-[0.3125rem] before:z-1 before:size-[0.6875rem] before:rounded-full before:bg-primary before:view-steps before:[--scale-from:0] before:[--scale-to:1] before:[--view-ease:cubic-bezier(0.22,1,0.36,1)] before:[--view-edge:cover] before:[--view-from:0.15] before:[--view-steps:view-scale] before:[--view-to:0.4] last:pb-0"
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
                    <blockquote class="mt-4 leading-relaxed text-pretty">
                        <p>{entry.quote}</p>
                    </blockquote>
                </li>
            {/each}
        </ol>
    </figure>
</section>
