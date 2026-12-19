<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FeaturesFanItem = { title: string; description: string };

    export type FeaturesFanProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: FeaturesFanItem[];
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'How we work',
        title = 'Three habits behind every project',
        description = 'None of them is clever. We just keep doing them, on small jobs and large ones.',
        items = [
            {
                title: 'We write first',
                description:
                    'Every page starts as a plain text document that you can read, change and sign off.',
            },
            {
                title: 'We ship small',
                description:
                    'A working piece every two weeks, on a real address, so you never wait for a big reveal.',
            },
            {
                title: 'We measure after',
                description:
                    'Six weeks after launch we look at the numbers with you and fix what they show.',
            },
        ],
        class: className,
        ...restProps
    }: FeaturesFanProps = $props();

    const surfaces = [
        'bg-card text-card-foreground',
        'bg-[color-mix(in_oklab,var(--primary)_12%,var(--card))] text-card-foreground',
        'bg-primary text-primary-foreground',
    ];

    const siblingFallback: Attachment<HTMLElement> = (node) => {
        if (CSS.supports('order', 'sibling-index()')) {
            return;
        }

        let stop: (() => void) | undefined;
        let cancelled = false;

        import('@/lib/sibling-index.js').then(({ siblingIndex }) => {
            if (!cancelled) {
                stop = siblingIndex(node);
            }
        });

        return () => {
            cancelled = true;
            stop?.();
        };
    };
</script>

<section
    bind:this={ref}
    data-tlxk="features-fan"
    {...restProps}
    class={cn(
        'mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-[2fr_3fr] lg:gap-16',
        className,
    )}
>
    <div class="max-w-xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul
        {@attach siblingFallback}
        role="list"
        class="stagger grid gap-4 [--stagger:70ms] sm:grid-cols-3 lg:fan lg:grid-cols-1 lg:gap-0 lg:py-10 lg:[--fan-angle:5deg] lg:[--fan-lift:1.25rem] lg:[--fan-origin:50%_50%] lg:[--fan-spread:10.5rem] lg:hover:[--fan-angle:0deg] lg:hover:[--fan-lift:0rem] lg:hover:[--fan-spread:12.75rem] lg:has-focus-visible:[--fan-angle:0deg] lg:has-focus-visible:[--fan-lift:0rem] lg:has-focus-visible:[--fan-spread:12.75rem]"
    >
        {#each items as item, i (item.title)}
            <li
                class={cn(
                    'flex flex-col justify-between gap-8 rounded-[calc(var(--radius)*2)] border p-6 shadow-[0_24px_48px_-24px_oklch(0_0_0/0.4)] lg:min-h-64 lg:w-48 lg:transition-[rotate,translate] lg:delay-(--stagger-delay) lg:duration-500 lg:ease-out lg:not-last:pr-8 lg:hover:z-10 motion-reduce:transition-none',
                    surfaces[i % surfaces.length],
                )}
            >
                <span class="font-heading text-3xl font-semibold tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                    <Heading as="h3" class="mb-0 text-lg/snug text-current">
                        {item.title}
                    </Heading>
                    <p class="mt-2 text-sm text-pretty opacity-90">
                        {item.description}
                    </p>
                </div>
            </li>
        {/each}
    </ul>
</section>
