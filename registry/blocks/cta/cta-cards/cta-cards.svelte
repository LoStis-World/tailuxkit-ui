<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaCardsItem = {
        title: string;
        description: string;
        link: ActionLink;
        featured?: boolean;
    };

    export type CtaCardsProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        title?: string;
        items?: CtaCardsItem[];
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Two ways to start speaking',
        items = [
            {
                title: 'Learn on your own',
                description:
                    'Five-minute lessons on the app, at your own pace. The first week is free.',
                link: { label: 'Start the free week', href: '#' },
                featured: true,
            },
            {
                title: 'Learn with a teacher',
                description:
                    'A 30-minute video call each week with a native speaker, on top of the app.',
                link: { label: 'Book a trial call', href: '#' },
            },
        ],
        effect = 'none',
        class: className,
        ...restProps
    }: CtaCardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-cards"
    {...restProps}
    class={cn(
        'mx-auto max-w-7xl overflow-x-clip px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <Heading
        display
        as="h2"
        class="mx-auto mb-10 max-w-4xl text-center text-balance sm:mb-16"
    >
        {title}
    </Heading>
    <ul
        role="list"
        class="view-track grid gap-3 md:auto-cols-fr md:grid-flow-col"
    >
        {#each items as item, i (item.title)}
            <li
                data-tlxk="cta-cards-item"
                data-featured={item.featured || undefined}
                style:--deal={(items.length - 1) / 2 - i}
                class="group/card @container relative flex flex-col rounded-[calc(var(--radius)*3)] border bg-card p-7 text-card-foreground data-featured:z-1 data-featured:border-transparent data-featured:bg-primary data-featured:text-primary-foreground sm:p-10 md:min-h-[26rem] md:view-steps md:[--transform-from:translateX(calc(var(--deal)*88%))_rotate(calc(var(--deal)*-14deg))] md:[--transform-to:translateX(0)_rotate(0deg)] md:[--view-ease:cubic-bezier(0.3,0.3,0.3,1)] md:[--view-edge:cover] md:[--view-from:0.16] md:[--view-steps:view-transform] md:[--view-to:0.46]"
            >
                <Heading
                    as="h3"
                    class="mb-0 text-[clamp(2rem,10cqw,3.5rem)]/[1.02] font-semibold tracking-tight text-balance text-current"
                >
                    {item.title}
                </Heading>
                <p
                    class="mt-5 max-w-sm text-pretty text-muted-foreground group-data-featured/card:text-primary-foreground/85"
                >
                    {item.description}
                </p>
                <div class="mt-auto pt-12">
                    <ActionButton
                        size="lg"
                        href={item.link.href}
                        variant={item.link.variant ??
                            (item.featured ? 'secondary' : 'default')}
                        effect={item.link.effect ?? effect}
                    >
                        {item.link.label}
                    </ActionButton>
                </div>
            </li>
        {/each}
    </ul>
</section>
