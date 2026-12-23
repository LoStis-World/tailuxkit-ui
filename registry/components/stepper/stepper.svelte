<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { StepperApi } from './context.js';

    export type StepperStep = {
        title: string;
        description?: string;
    };

    export type StepperProps = WithElementRef<
        Omit<HTMLAttributes<HTMLDivElement>, 'children'>
    > & {
        steps: StepperStep[];
        value?: number;
        variant?: 'numbers' | 'dots' | 'progress';
        orientation?: 'horizontal' | 'vertical';
        linear?: boolean;
        label?: string;
        listClass?: string;
        children?: Snippet<[StepperApi]>;
    };
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { setStepperContext } from './context.js';

    let {
        ref = $bindable(null),
        steps,
        value = $bindable(0),
        variant = 'numbers',
        orientation = 'horizontal',
        linear = true,
        label = 'Progress',
        listClass,
        class: className,
        children,
        ...restProps
    }: StepperProps = $props();

    const uid = $props.id();

    let reached = $state(0);
    const furthest = $derived(Math.max(reached, value));
    const count = $derived(steps.length);

    function goTo(index: number, focusPanel = false): void {
        const target = Math.min(Math.max(index, 0), count - 1);

        if (linear && target > furthest + 1) {
            return;
        }

        reached = Math.max(furthest, target);
        value = target;

        if (focusPanel) {
            tick().then(() =>
                document.getElementById(`${uid}-panel-${target}`)?.focus(),
            );
        }
    }

    const api: StepperApi = {
        get value() {
            return value;
        },
        get count() {
            return count;
        },
        get isFirst() {
            return value === 0;
        },
        get isLast() {
            return value === count - 1;
        },
        next: () => goTo(value + 1, true),
        previous: () => goTo(value - 1, true),
        goTo: (index) => goTo(index, true),
    };

    setStepperContext({
        api: () => api,
        panelId: (index) => `${uid}-panel-${index}`,
        triggerId: (index) => `${uid}-step-${index}`,
    });

    function stateOf(index: number): 'current' | 'complete' | 'upcoming' {
        if (index === value) {
            return 'current';
        }

        return index < furthest ? 'complete' : 'upcoming';
    }

    const current = $derived(steps[value]);
</script>

{#snippet check()}
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.5"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
        class="size-4"
    >
        <path d="m5 12 5 5L20 7" />
    </svg>
{/snippet}

{#snippet srState(index: number)}
    <span class="sr-only">Step {index + 1}:&nbsp;</span>
{/snippet}

{#snippet srDone(index: number)}
    {#if stateOf(index) === 'complete'}
        <span class="sr-only">, completed</span>
    {/if}
{/snippet}

<div
    bind:this={ref}
    data-tlxk="stepper"
    data-variant={variant}
    data-orientation={orientation}
    {...restProps}
    class={cn(
        'group/stepper grid gap-8 data-[orientation=vertical]:md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]',
        className,
    )}
>
    <nav aria-label={label} class="min-w-0">
        {#if variant === 'progress'}
            <p
                class="mb-3 flex items-baseline justify-between gap-4 text-sm"
                aria-hidden="true"
            >
                <span class="font-medium">{current?.title}</span>
                <span class="text-muted-foreground tabular-nums">
                    {value + 1} / {count}
                </span>
            </p>
        {/if}

        <ol
            role="list"
            class={cn(
                'flex',
                variant === 'numbers' &&
                    'gap-3 group-data-[orientation=vertical]/stepper:flex-col group-data-[orientation=vertical]/stepper:gap-0',
                variant === 'dots' &&
                    'items-center gap-3 group-data-[orientation=vertical]/stepper:flex-col group-data-[orientation=vertical]/stepper:items-start',
                variant === 'progress' &&
                    'gap-1.5 group-data-[orientation=vertical]/stepper:flex-col',
                listClass,
            )}
        >
            {#each steps as step, i (i)}
                {const state = $derived(stateOf(i))}
                {const enabled = $derived(!linear || i <= furthest)}
                <li
                    data-state={state}
                    class={cn(
                        'group/step relative',
                        variant === 'numbers' &&
                            'flex min-w-0 flex-1 items-center gap-3 last:flex-none group-data-[orientation=vertical]/stepper:flex-none group-data-[orientation=vertical]/stepper:pb-8 group-data-[orientation=vertical]/stepper:last:pb-0',
                        variant === 'numbers' &&
                            'not-last:after:h-px not-last:after:min-w-4 not-last:after:flex-1 not-last:after:bg-border not-last:after:transition-colors data-[state=complete]:not-last:after:bg-primary group-data-[orientation=vertical]/stepper:not-last:after:absolute group-data-[orientation=vertical]/stepper:not-last:after:top-10 group-data-[orientation=vertical]/stepper:not-last:after:bottom-2 group-data-[orientation=vertical]/stepper:not-last:after:left-4 group-data-[orientation=vertical]/stepper:not-last:after:h-auto group-data-[orientation=vertical]/stepper:not-last:after:w-px group-data-[orientation=vertical]/stepper:not-last:after:min-w-0',
                        variant === 'progress' &&
                            'flex-1 group-data-[orientation=vertical]/stepper:flex-none',
                    )}
                >
                    {#if variant === 'numbers'}
                        <button
                            type="button"
                            id="{uid}-step-{i}"
                            aria-current={state === 'current'
                                ? 'step'
                                : undefined}
                            disabled={!enabled}
                            onclick={() => goTo(i)}
                            class="flex min-w-0 items-center gap-3 rounded-lg text-left outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed group-data-[orientation=vertical]/stepper:items-start"
                        >
                            <span
                                aria-hidden="true"
                                class="grid size-8 shrink-0 place-items-center rounded-full border text-sm font-medium tabular-nums transition-colors group-data-[state=complete]/step:border-primary group-data-[state=complete]/step:text-primary group-data-[state=current]/step:border-primary group-data-[state=current]/step:bg-primary group-data-[state=current]/step:text-primary-foreground group-data-[state=upcoming]/step:text-muted-foreground"
                            >
                                {#if state === 'complete'}
                                    {@render check()}
                                {:else}
                                    {i + 1}
                                {/if}
                            </span>
                            <span
                                class="flex min-w-0 flex-col max-sm:group-data-[orientation=horizontal]/stepper:sr-only"
                            >
                                <span
                                    class="truncate text-sm font-medium group-data-[state=upcoming]/step:text-muted-foreground"
                                >
                                    {@render srState(
                                        i,
                                    )}{step.title}{@render srDone(i)}
                                </span>
                                {#if step.description}
                                    <span
                                        class="truncate text-xs text-muted-foreground max-md:group-data-[orientation=horizontal]/stepper:hidden"
                                    >
                                        {step.description}
                                    </span>
                                {/if}
                            </span>
                        </button>
                    {:else}
                        <button
                            type="button"
                            id="{uid}-step-{i}"
                            aria-current={state === 'current'
                                ? 'step'
                                : undefined}
                            disabled={!enabled}
                            onclick={() => goTo(i)}
                            class={cn(
                                'relative block rounded-full outline-none transition-[background-color,width,height] duration-300 after:absolute after:-inset-2 focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed motion-reduce:transition-none',
                                'group-data-[state=complete]/step:bg-primary/60 group-data-[state=current]/step:bg-primary group-data-[state=upcoming]/step:bg-border',
                                variant === 'dots' &&
                                    'size-2.5 group-data-[state=current]/step:w-8 group-data-[orientation=vertical]/stepper:group-data-[state=current]/step:h-8 group-data-[orientation=vertical]/stepper:group-data-[state=current]/step:w-2.5',
                                variant === 'progress' &&
                                    'h-1.5 w-full group-data-[orientation=vertical]/stepper:h-10 group-data-[orientation=vertical]/stepper:w-1.5',
                            )}
                        >
                            <span class="sr-only">
                                {@render srState(i)}{step.title}{@render srDone(
                                    i,
                                )}
                            </span>
                        </button>
                    {/if}
                </li>
            {/each}
        </ol>

        {#if variant === 'numbers'}
            <p
                class="mt-3 text-sm font-medium group-data-[orientation=vertical]/stepper:hidden sm:hidden"
                aria-hidden="true"
            >
                {current?.title}
            </p>
        {:else if variant === 'dots'}
            <p class="mt-3 text-sm" aria-hidden="true">
                <span class="text-muted-foreground tabular-nums">
                    {value + 1} / {count}
                </span>
                <span class="ml-2 font-medium">{current?.title}</span>
            </p>
        {/if}

        <p class="sr-only" aria-live="polite">
            Step {value + 1} of {count}: {current?.title}
        </p>
    </nav>

    <div class="min-w-0">
        {@render children?.(api)}
    </div>
</div>
