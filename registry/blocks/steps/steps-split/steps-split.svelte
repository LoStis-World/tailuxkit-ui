<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsSplitStep = {
        title: string;
        description: string;
        duration?: string;
    };

    export type StepsSplitLink = { label: string; href: string };

    export type StepsSplitProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        link?: StepsSplitLink | null;
        steps?: StepsSplitStep[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'How a project runs',
        title = 'Six weeks from first call to launch',
        description = 'Every project follows the same steps, so you always know what happens next and what we need from you.',
        link = { label: 'Book a first call', href: '#' },
        steps = [
            {
                title: 'First call',
                description:
                    'We listen, ask a lot of questions and tell you honestly whether we are the right fit.',
                duration: '1 hour',
            },
            {
                title: 'Proposal',
                description:
                    'A fixed price, a schedule and a list of what is included and what is not.',
                duration: '3 days',
            },
            {
                title: 'Design',
                description:
                    'Two rounds of designs on real content, reviewed together on a call.',
                duration: '2 weeks',
            },
            {
                title: 'Build',
                description:
                    'We build in small steps you can try in the browser every Friday.',
                duration: '3 weeks',
            },
            {
                title: 'Launch',
                description:
                    'We move the site live, check every page and stay on call for the first week.',
                duration: '1 week',
            },
        ],
        class: className,
        ...restProps
    }: StepsSplitProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="steps-split"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[1fr_1.3fr] lg:gap-20',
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
        {#if link}
            <a
                href={link.href}
                class="mt-8 inline-flex items-center gap-2 rounded-md font-medium text-[var(--primary-text,var(--primary))] underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {link.label}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="size-4"
                >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </a>
        {/if}
    </div>

    <ol role="list" class="flex flex-col">
        {#each steps as step, i (step.title)}
            <li
                class="relative grid grid-cols-[3rem_1fr] gap-x-6 pb-12 last:pb-0"
            >
                {#if i < steps.length - 1}
                    <span
                        aria-hidden="true"
                        class="absolute top-14 bottom-2 left-6 w-px bg-border"
                    ></span>
                {/if}
                <span
                    class="grid size-12 place-items-center rounded-2xl bg-primary font-heading text-lg font-semibold text-primary-foreground tabular-nums"
                >
                    {String(i + 1).padStart(2, '0')}
                </span>
                <div class="pt-2.5">
                    <div
                        class="flex flex-wrap items-baseline justify-between gap-x-4"
                    >
                        <Heading as="h3" class="mb-0 text-xl/snug">
                            {step.title}
                        </Heading>
                        {#if step.duration}
                            <p class="text-sm text-muted-foreground">
                                {step.duration}
                            </p>
                        {/if}
                    </div>
                    <p class="mt-2 max-w-lg text-pretty text-muted-foreground">
                        {step.description}
                    </p>
                </div>
            </li>
        {/each}
    </ol>
</section>
