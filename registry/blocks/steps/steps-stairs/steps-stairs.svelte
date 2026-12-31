<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsStairsStep = {
        title: string;
        description?: string;
        image?: PictureSource;
        alt?: string;
    };

    export type StepsStairsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        steps?: StepsStairsStep[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'How an order works',
        title = 'Four steps from sketch to your living room',
        description = 'Every piece is made to measure. This is what happens between your first message and the day it arrives.',
        steps = [
            {
                title: 'Tell us about the room',
                description:
                    'Send a few photos and the measurements. A rough idea is enough.',
            },
            {
                title: 'Pick a sketch',
                description:
                    'You get three drawings within a week, each with a price.',
            },
            {
                title: 'Built in the workshop',
                description:
                    'Oak or ash from local sawmills, joined by hand over four to six weeks.',
            },
            {
                title: 'Delivered and set up',
                description:
                    'We carry it in, put it together and take the packaging back with us.',
            },
        ],
        class: className,
        ...restProps
    }: StepsStairsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="steps-stairs"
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

    <ol
        role="list"
        style:--n={steps.length}
        class="mt-14 grid items-start gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4"
    >
        {#each steps as step, i (step.title)}
            <li
                style:--i={i}
                class="relative sm:max-lg:odd:mt-12 lg:mt-[calc((var(--n)-1-var(--i))*3.5rem)]"
            >
                <div
                    class="[mask:radial-gradient(circle_at_calc(100%-1.5rem)_1.5rem,#0000_1.875rem,#000_calc(1.875rem+0.5px))]"
                >
                    {#if step.image}
                        <Picture
                            box={4 / 5}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 16.5}rem, (min-width: 64rem) ${zoom * 23}vw, (min-width: 40rem) ${zoom * 46}vw, 104vw`}
                            src={step.image}
                            alt={step.alt ?? ''}
                            loading="lazy"
                            decoding="async"
                            class="aspect-4/3 sm:aspect-4/5 w-full rounded-[calc(var(--radius)*2)] object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            style:--shade="{((i % 5) + 1) * 3 + 4}%"
                            class="aspect-4/3 sm:aspect-4/5 rounded-[calc(var(--radius)*2)] bg-[color-mix(in_oklab,var(--foreground)_var(--shade),transparent)]"
                        ></div>
                    {/if}
                </div>
                <span
                    aria-hidden="true"
                    class="absolute top-0 right-0 grid size-12 place-items-center rounded-full bg-primary font-semibold text-primary-foreground tabular-nums"
                >
                    {i + 1}
                </span>
                <Heading as="h3" class="mt-5 mb-0 text-xl/snug">
                    {step.title}
                </Heading>
                {#if step.description}
                    <p class="mt-2 text-pretty text-muted-foreground">
                        {step.description}
                    </p>
                {/if}
            </li>
        {/each}
    </ol>
</section>
