<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContentGuideStep = {
        title: string;
        text?: string;
        hint?: string;
    };

    export type ContentGuideProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        time?: string;
        needsLabel?: string;
        needs?: string[];
        steps?: ContentGuideStep[];
        done?: number[];
        progressLabel?: (done: number, total: number) => string;
        doneLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Checkbox } from '@/components/checkbox';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Put up your own gauge',
        description = 'You need one calm afternoon at low water and somebody who holds the pipe.',
        time = 'About two hours',
        needsLabel = 'Have this ready',
        needs = [
            'The Ebb gauge with its float',
            'Two steel clamps and four screws',
            'A drill and a 10 mm bit',
            'A spirit level',
        ],
        steps = [
            {
                title: 'Find the right spot',
                text: 'Choose a wall that faces away from the open sea and still has water at the lowest tide. A place behind a pier is perfect.',
            },
            {
                title: 'Mark the height',
                text: 'Hold the pipe against the wall so that its lower end stays under water. Mark both clamps and check them with the level.',
                hint: 'A pipe that leans by five degrees already measures wrong.',
            },
            {
                title: 'Fix the pipe',
                text: 'Drill the four holes, screw on the clamps and slide the pipe in from above. Tighten it once it stands straight.',
            },
            {
                title: 'Drop in the float',
                text: 'It should sink a little and then rise by itself. If it sticks, rinse the pipe with fresh water.',
            },
            {
                title: 'Say hello',
                text: 'Open the app next to the gauge. It finds the new one on its own and asks you for a name.',
            },
        ],
        done = $bindable([]),
        progressLabel = (count, total) => `${count} of ${total} steps done`,
        doneLabel = 'All done. The first reading arrives in ten seconds.',
        class: className,
        ...restProps
    }: ContentGuideProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="content-guide"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl items-start gap-x-20 gap-y-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[2fr_3fr]',
        className,
    )}
>
    <div class="lg:sticky lg:top-24">
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">{description}</p>
        {/if}
        {#if time}
            <p class="mt-4 font-medium">{time}</p>
        {/if}
        {#if needs.length}
            <div class="mt-8 rounded-[calc(var(--radius)*1.75)] bg-muted p-6">
                <Heading
                    as="h3"
                    class="mb-3 font-sans text-base font-medium tracking-normal"
                >
                    {needsLabel}
                </Heading>
                <ul
                    class="grid list-disc gap-2 ps-5 text-muted-foreground marker:text-foreground/40"
                >
                    {#each needs as need, n (n)}
                        <li>{need}</li>
                    {/each}
                </ul>
            </div>
        {/if}
    </div>

    <div>
        <ol role="list">
            {#each steps as step, s (s)}
                <li
                    data-tlxk="content-guide-step"
                    class="group/step relative pb-10 before:absolute before:top-9 before:bottom-1 before:left-[0.5625rem] before:w-0.5 before:rounded-full before:bg-border after:absolute after:top-9 after:bottom-1 after:left-[0.5625rem] after:w-0.5 after:origin-top after:scale-y-0 after:rounded-full after:bg-primary last:pb-0 last:before:hidden last:after:hidden has-checked:after:scale-y-100 motion-safe:after:transition-[scale] motion-safe:after:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:after:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                >
                    <label
                        class="grid cursor-pointer grid-cols-[1.25rem_minmax(0,1fr)] gap-x-5"
                    >
                        <Checkbox
                            class="mt-1"
                            bind:checked={
                                () => done.includes(s),
                                (on) =>
                                    (done = on
                                        ? [...done, s]
                                        : done.filter((step) => step !== s))
                            }
                        />
                        <span>
                            <span
                                class="block font-heading text-xl font-semibold tracking-tight transition-colors group-has-checked/step:text-muted-foreground"
                            >
                                <span class="tabular-nums">{s + 1}.</span>
                                {step.title}
                            </span>
                            {#if step.text}
                                <span
                                    class="mt-2 block max-w-prose text-pretty text-muted-foreground"
                                >
                                    {step.text}
                                </span>
                            {/if}
                        </span>
                    </label>
                    {#if step.hint}
                        <p
                            class="ms-10 mt-4 max-w-prose rounded-[calc(var(--radius)*1.25)] border px-4 py-3 text-pretty"
                        >
                            {step.hint}
                        </p>
                    {/if}
                </li>
            {/each}
        </ol>
        <p
            aria-live="polite"
            class="ms-10 mt-10 border-t pt-5 font-medium tabular-nums"
        >
            {done.length >= steps.length
                ? doneLabel
                : progressLabel(done.length, steps.length)}
        </p>
    </div>
</section>
