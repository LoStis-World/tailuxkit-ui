<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsTerminalItem = {
        title: string;
        description?: string;
        command: string;
        output?: string[];
    };

    export type StepsTerminalProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        terminalTitle?: string;
        steps?: StepsTerminalItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Terminal, type TerminalLine } from '@/components/terminal';

    let {
        ref = $bindable(null),
        eyebrow = 'Quick start',
        title = 'Online in three commands',
        description,
        terminalTitle = '~/my-shop',
        steps = [
            {
                title: 'Create a project',
                description: 'Pick a template or start empty.',
                command: 'harbor init my-shop',
                output: ['✔ Created 12 files'],
            },
            {
                title: 'Look at it locally',
                description: 'Changes show up as you save.',
                command: 'harbor dev',
                output: ['Ready on http://localhost:4000'],
            },
            {
                title: 'Put it online',
                description: 'You get an address with a certificate.',
                command: 'harbor deploy',
                output: ['✔ Uploaded', '✔ Live at my-shop.example.com'],
            },
        ],
        class: className,
        ...restProps
    }: StepsTerminalProps = $props();

    const lines: TerminalLine[] = $derived(
        steps.flatMap((step) => [
            { kind: 'command' as const, text: step.command },
            ...(step.output ?? []).map((text) => ({
                kind: 'output' as const,
                text,
            })),
        ]),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="steps-terminal"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:items-center lg:gap-16',
        className,
    )}
>
    <div>
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0 text-balance">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <ol role="list" class="mt-10 grid gap-6 [counter-reset:step]">
            {#each steps as step (step.title)}
                <li
                    data-tlxk="steps-terminal-item"
                    class="flex gap-4 [counter-increment:step] before:grid before:size-8 before:shrink-0 before:place-items-center before:rounded-md before:border before:border-input before:text-sm before:font-semibold before:tabular-nums before:content-[counter(step)]"
                >
                    <div class="min-w-0">
                        <Heading
                            as="h3"
                            class="mt-0.5 mb-0 text-lg font-semibold"
                        >
                            {step.title}
                        </Heading>
                        {#if step.description}
                            <p class="mt-1 text-pretty text-muted-foreground">
                                {step.description}
                            </p>
                        {/if}
                    </div>
                </li>
            {/each}
        </ol>
    </div>
    <Terminal {lines} title={terminalTitle} class="w-full min-w-0" />
</section>
