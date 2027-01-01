<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { HighlightedCode } from '@/components/code-block';

    export type ContentWalkthroughStep = {
        title: string;
        text: string;
        lines: string;
    };

    export type ContentWalkthroughProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        file?: string;
        code?: HighlightedCode | string;
        steps?: ContentWalkthroughStep[];
        linesLabel?: string;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { observer } from '@/lib/observer.js';
    import { cn } from '@/lib/utils.js';
    import { CodeBlock } from '@/components/code-block';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'The Ebb API',
        title = 'A warning before you run aground',
        description = 'Fourteen lines between you and a boat that sits in the mud until evening.',
        file = 'leave-in-time.js',
        code = `const harbor = 'hvaler'
const answer = await fetch(
    '/api/tides?harbor=' + harbor,
)
const { tides } = await answer.json()

// The list starts at midnight
const next = tides.find(
    ({ time }) => new Date(time) > new Date(),
)

if (next.height < 0.4) {
    notify('Too shallow, leave at ' + next.safe)
}`,
        steps = [
            {
                title: 'Name your harbor',
                text: 'Every gauge has a short name. This one belongs to the harbor at Hvaler, and it is the only thing you have to change.',
                lines: '1',
            },
            {
                title: 'Ask for today',
                text: 'One request returns every high and low tide of the day, already corrected for wind and air pressure.',
                lines: '2-5',
            },
            {
                title: 'Find the next one',
                text: 'The list starts at midnight, so skip everything that is over. What remains first is the tide you will meet.',
                lines: '7-10',
            },
            {
                title: 'Say it in time',
                text: 'Below 40 centimeters the keel touches the ground. The answer also knows when the water is back.',
                lines: '12-14',
            },
        ],
        linesLabel = 'Lines',
        class: className,
        ...restProps
    }: ContentWalkthroughProps = $props();

    let active = $state(-1);

    const follow: Attachment<HTMLElement> = (list) =>
        observer({
            elements: [...list.children],
            once: false,
            options: {
                rootMargin: matchMedia('(min-width: 64rem)').matches
                    ? '-50% 0px'
                    : '-70% 0px -30%',
            },
            callback: (step, visible) => {
                if (visible) {
                    active = [...list.children].indexOf(step);
                }
            },
        });
</script>

<section
    bind:this={ref}
    data-tlxk="content-walkthrough"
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

    <div
        class="mt-12 grid grid-cols-1 items-start gap-x-16 sm:mt-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
    >
        <CodeBlock
            {code}
            title={file}
            lineNumbers
            focus={steps[active]?.lines}
            class="sticky top-4 z-1 rounded-[calc(var(--radius)*1.75)] text-card-foreground shadow-xl shadow-black/5 lg:top-[max(2rem,calc(50svh-15rem))] lg:col-start-2 lg:row-start-1 dark:shadow-black/40 [&_pre]:max-h-[34svh] lg:[&_pre]:max-h-[60svh]"
        />

        <ol
            role="list"
            {@attach follow}
            class="lg:col-start-1 lg:row-start-1 lg:-mt-[12svh] lg:pb-[6svh]"
        >
            {#each steps as step, i (i)}
                <li
                    data-tlxk="content-walkthrough-step"
                    data-dim={active >= 0 && active !== i ? '' : undefined}
                    class="group/step flex min-h-[46svh] flex-col justify-center py-10"
                >
                    <div>
                        <p
                            class="mb-3 text-sm font-medium text-[var(--primary-text,var(--primary))] tabular-nums group-data-dim/step:text-muted-foreground motion-safe:transition-colors motion-safe:duration-[calc(700ms*var(--motion-tempo,1))]"
                        >
                            {linesLabel}
                            {step.lines}
                        </p>
                        <Heading
                            as="h3"
                            class="mb-0 group-data-dim/step:text-muted-foreground motion-safe:transition-colors motion-safe:duration-[calc(700ms*var(--motion-tempo,1))]"
                        >
                            {step.title}
                        </Heading>
                        <p
                            class="mt-3 max-w-[44ch] text-pretty text-muted-foreground"
                        >
                            {step.text}
                        </p>
                    </div>
                </li>
            {/each}
        </ol>
    </div>
</section>
