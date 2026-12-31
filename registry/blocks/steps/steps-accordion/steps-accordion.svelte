<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsAccordionStep = {
        title: string;
        description: string;
        image?: PictureSource;
        alt?: string;
    };

    export type StepsAccordionProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        steps?: StepsAccordionStep[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Open a shop',
        title = 'Four steps, one afternoon',
        steps = [
            {
                title: 'Sign up',
                description:
                    'An email and a password. No card, no call with sales.',
            },
            {
                title: 'Add products',
                description:
                    'Drag photos in, write a line about each one and set a price. Variants like size and color take one click.',
            },
            {
                title: 'Choose a look',
                description:
                    'Pick one of twelve themes and your colors. Everything works on phones from the start.',
            },
            {
                title: 'Go live',
                description:
                    'Connect payments, press publish and share the link wherever your customers are.',
            },
        ],
        class: className,
        ...restProps
    }: StepsAccordionProps = $props();

    const uid = $props.id();
    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="steps-accordion"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <ol class="border-t">
        {#each steps as step, i (step.title)}
            <li class="border-b">
                <details
                    name="{uid}-step"
                    open={i === 0}
                    data-tlxk="steps-accordion-step"
                    class="group [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-[calc(400ms*var(--motion-tempo,1))] details-content:ease-[cubic-bezier(0.22,1,0.36,1)] open:details-content:h-auto open:details-content:duration-[calc(600ms*var(--motion-tempo,1))] motion-reduce:details-content:transition-none"
                >
                    <summary
                        class="flex cursor-pointer list-none items-center gap-6 py-6 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                    >
                        <span
                            aria-hidden="true"
                            class="font-heading text-4xl font-semibold text-foreground/25 tabular-nums transition-colors duration-500 group-open:text-[var(--primary-text,var(--primary))] sm:w-20 sm:text-5xl"
                        >
                            {String(i + 1).padStart(2, '0')}
                        </span>
                        <span
                            class="font-heading flex-1 text-xl font-semibold tracking-tight sm:text-2xl"
                        >
                            {step.title}
                        </span>
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            class="size-6 shrink-0 transition-[rotate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-open:rotate-45 motion-reduce:transition-none"
                        >
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                    </summary>
                    <div
                        class="grid gap-6 pb-10 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-12 sm:ps-26"
                    >
                        <p class="max-w-md text-pretty text-muted-foreground">
                            {step.description}
                        </p>
                        {#if step.image}
                            <Picture
                                box={4 / 3}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 29.75}rem, (min-width: 48rem) ${zoom * 41}vw, ${zoom * 92}vw`}
                                src={step.image}
                                alt={step.alt ?? ''}
                                loading="lazy"
                                class="aspect-4/3 w-full rounded-[calc(var(--radius)*2)] object-cover"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                class={cn(
                                    'aspect-4/3 w-full rounded-[calc(var(--radius)*2)]',
                                    tints[i % tints.length],
                                )}
                            ></div>
                        {/if}
                    </div>
                </details>
            </li>
        {/each}
    </ol>
</section>
