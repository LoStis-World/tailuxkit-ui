<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsSlabsItem = { title: string; description: string };

    export type StepsSlabsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        steps?: StepsSlabsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'From old bike to your bike',
        steps = [
            {
                title: 'Bring what you have',
                description:
                    'Rust, flat tyres and missing pedals are fine. The frame is what counts.',
            },
            {
                title: 'Choose how it rides',
                description:
                    'We talk about hills, luggage and the color, and you get a fixed price.',
            },
            {
                title: 'Ride it home',
                description:
                    'After about two weeks it stands in the window. The first service is on us.',
            },
        ],
        class: className,
        ...restProps
    }: StepsSlabsProps = $props();

    const tones = [
        'bg-secondary text-secondary-foreground',
        'bg-primary text-primary-foreground',
        'bg-foreground text-background',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="steps-slabs"
    {...restProps}
    class={cn('pt-16 sm:pt-24', className)}
>
    <Heading
        as="h2"
        class="mx-auto mb-10 max-w-7xl px-4 text-balance sm:mb-14 sm:px-6 sm:text-5xl"
    >
        {title}
    </Heading>
    <ol role="list">
        {#each steps as step, i (step.title)}
            <li
                data-tlxk="steps-slabs-item"
                class={cn('group overflow-clip', tones[i % tones.length])}
            >
                <div
                    class="mx-auto flex max-w-7xl items-end justify-between gap-4 px-4 group-even:flex-row-reverse sm:gap-12 sm:px-6"
                >
                    <div class="max-w-xl self-center py-10">
                        <Heading
                            as="h3"
                            class="mb-0 text-2xl font-semibold text-balance text-current sm:text-4xl"
                        >
                            {step.title}
                        </Heading>
                        <p class="mt-3 text-pretty sm:text-lg">
                            {step.description}
                        </p>
                    </div>
                    <span
                        aria-hidden="true"
                        class="-mb-[0.14em] shrink-0 pt-8 font-heading text-[clamp(9rem,30vw,24rem)]/[0.8] font-bold tracking-tighter"
                    >
                        {i + 1}
                    </span>
                </div>
            </li>
        {/each}
    </ol>
</section>
