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
        eyebrow = 'How it runs',
        title = 'Three habits behind a full calendar',
        description = 'None of them is clever. They just happen every time, without you.',
        items = [
            {
                title: 'Confirm at once',
                description:
                    'The client gets the time, the place and a calendar entry the moment they book.',
            },
            {
                title: 'Remind the day before',
                description:
                    'A short text with a link to move the booking, so nobody has to call you about it.',
            },
            {
                title: 'Fill the gap',
                description:
                    'When someone cancels, the next person on the waiting list is offered the slot.',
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
        'mx-auto grid max-w-7xl gap-12 overflow-x-clip px-4 py-20 sm:px-6 sm:py-28 lg:gap-16',
        className,
    )}
>
    <div class="max-w-4xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul
        {@attach siblingFallback}
        role="list"
        class="stagger grid gap-4 [--stagger:70ms] sm:grid-cols-3 lg:fan lg:grid-cols-1 lg:gap-0 lg:py-12 lg:[--fan-angle:5deg] lg:[--fan-lift:1.25rem] lg:[--fan-origin:50%_50%] lg:[--fan-spread:17.25rem] lg:hover:[--fan-angle:0deg] lg:hover:[--fan-lift:0rem] lg:hover:[--fan-spread:19.25rem] lg:has-focus-visible:[--fan-angle:0deg] lg:has-focus-visible:[--fan-lift:0rem] lg:has-focus-visible:[--fan-spread:19.25rem]"
    >
        {#each items as item, i (item.title)}
            <li
                class={cn(
                    'flex flex-col justify-between gap-8 rounded-[calc(var(--radius)*3)] border p-6 sm:p-8 shadow-[0_24px_48px_-24px_oklch(0_0_0/0.4)] lg:min-h-96 lg:w-72 lg:transition-[rotate,translate] lg:delay-(--stagger-delay) lg:duration-600 lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:hover:z-10 motion-reduce:transition-none',
                    surfaces[i % surfaces.length],
                )}
            >
                <Heading
                    as="h3"
                    class="mb-0 text-2xl tracking-tight text-current"
                >
                    {item.title}
                </Heading>
                <p class="text-pretty opacity-90">
                    {item.description}
                </p>
            </li>
        {/each}
    </ul>
</section>
