<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsProgressStep = {
        title: string;
        description: string;
        done?: boolean;
        href?: string;
        action?: string;
    };

    export type StepsProgressProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        doneLabel?: string;
        steps?: StepsProgressStep[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Getting started',
        title = 'Your shop is almost open',
        description = 'Five things to do before the first order. Most people finish in under an hour.',
        doneLabel = 'done',
        steps = [
            {
                title: 'Create your account',
                description: 'Name, email and a password.',
                done: true,
            },
            {
                title: 'Pick a shop name',
                description: 'You can change it later.',
                done: true,
            },
            {
                title: 'Add your first product',
                description: 'A photo, a line about it and a price.',
                href: '#',
                action: 'Add product',
            },
            {
                title: 'Connect payments',
                description: 'Card, wallet and bank transfer in one step.',
                href: '#',
                action: 'Connect',
            },
            {
                title: 'Share your link',
                description: 'Post it, print it or put it in your bio.',
                href: '#',
                action: 'Copy link',
            },
        ],
        class: className,
        ...restProps
    }: StepsProgressProps = $props();

    const finished = $derived(steps.filter((step) => step.done).length);
    const current = $derived(steps.findIndex((step) => !step.done));
</script>

<section
    bind:this={ref}
    data-tlxk="steps-progress"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16',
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
    </div>
    <div class="view-track rounded-[calc(var(--radius)*2.5)] bg-muted p-2">
        <div class="flex items-center gap-4 px-4 pt-5 pb-6">
            <div
                aria-hidden="true"
                style:--progress="{(finished / Math.max(1, steps.length)) *
                    100}%"
                class="h-2.5 flex-1 overflow-clip rounded-full bg-foreground/10 before:block before:h-full before:w-(--progress) before:rounded-full before:bg-primary before:view-steps before:[--clip-from:inset(0_100%_0_0_round_99px)] before:[--clip-to:inset(0_0_0_0_round_99px)] before:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] before:[--view-edge:cover] before:[--view-from:0.1] before:[--view-steps:view-clip] before:[--view-to:0.4]"
            ></div>
            <p class="font-medium tabular-nums">
                {finished} / {steps.length}
                {doneLabel}
            </p>
        </div>
        <ol class="flex flex-col gap-1">
            {#each steps as step, i (step.title)}
                <li
                    data-tlxk="steps-progress-step"
                    aria-current={i === current ? 'step' : undefined}
                    class={cn(
                        'flex flex-wrap items-start gap-4 rounded-[calc(var(--radius)*2)] p-4 sm:p-5',
                        i === current && 'bg-background',
                    )}
                >
                    <span
                        aria-hidden="true"
                        class={cn(
                            'mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border-2',
                            step.done
                                ? 'border-primary bg-primary text-primary-foreground'
                                : i === current
                                  ? 'border-primary'
                                  : 'border-foreground/20',
                        )}
                    >
                        {#if step.done}
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="3"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                class="size-3.5"
                            >
                                <path d="m5 12 5 5 9-10" />
                            </svg>
                        {/if}
                    </span>
                    <div class="min-w-40 flex-1">
                        <p
                            class={cn(
                                'font-medium',
                                step.done && 'text-muted-foreground',
                            )}
                        >
                            {step.title}
                            {#if step.done}<span class="sr-only">
                                    ({doneLabel})
                                </span>{/if}
                        </p>
                        <p class="mt-0.5 text-muted-foreground">
                            {step.description}
                        </p>
                    </div>
                    {#if step.href && !step.done && step.action}
                        <Button
                            size="lg"
                            href={step.href}
                            class={cn(
                                i === current
                                    ? 'bg-foreground text-background hover:bg-foreground/85'
                                    : 'bg-foreground/8 text-foreground hover:bg-foreground/15',
                            )}
                        >
                            {step.action}<span class="sr-only">
                                : {step.title}
                            </span>
                        </Button>
                    {/if}
                </li>
            {/each}
        </ol>
    </div>
</section>
