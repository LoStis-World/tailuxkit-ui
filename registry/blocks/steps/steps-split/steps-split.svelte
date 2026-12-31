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
    import { Button } from '@/components/ui/button';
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
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1fr_1.3fr] lg:gap-20',
        className,
    )}
>
    <div class="lg:sticky lg:top-24 lg:self-start">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        {#if link}
            <Button
                size="lg"
                href={link.href}
                class="group/link mt-8 bg-foreground text-background hover:bg-foreground/85"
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
                    class="size-4 transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1 motion-reduce:transition-none"
                >
                    <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </Button>
        {/if}
    </div>

    <ol role="list" class="view-track flex flex-col">
        {#each steps as step, i (step.title)}
            <li
                style:--view-from={0.14 + (i / steps.length) * 0.5}
                style:--view-to={0.14 + ((i + 1) / steps.length) * 0.5}
                class="relative grid grid-cols-[3rem_1fr] gap-x-6 pb-14 last:pb-0"
            >
                {#if i < steps.length - 1}
                    <span
                        aria-hidden="true"
                        class="absolute top-12 bottom-0 left-6 w-0.5 -translate-x-1/2 bg-muted after:absolute after:inset-0 after:origin-top after:bg-primary after:view-steps after:[--scale-from:1_0] after:[--scale-to:1_1] after:[--view-ease:linear] after:[--view-edge:cover] after:[--view-steps:view-scale]"
                    ></span>
                {/if}
                <span
                    class="grid size-12 place-items-center rounded-full bg-primary font-heading font-semibold text-primary-foreground tabular-nums"
                >
                    {i + 1}
                </span>
                <div class="pt-2.5">
                    <div
                        class="flex flex-wrap items-baseline justify-between gap-x-4"
                    >
                        <Heading as="h3" class="mb-0 text-2xl/snug">
                            {step.title}
                        </Heading>
                        {#if step.duration}
                            <p
                                class="font-medium text-muted-foreground tabular-nums"
                            >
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
