<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { ActionLink } from '@/components/action-button';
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
        class: className,
        ...restProps
    }: CtaCardsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-cards"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <Heading as="h2" class="mb-10 text-center">{title}</Heading>
    <ul role="list" class="grid gap-4 md:grid-cols-2">
        {#each items as item (item.title)}
            <li
                data-tlxk="cta-cards-item"
                data-featured={item.featured || undefined}
                class="group/card flex flex-col rounded-[calc(var(--radius)*3)] border bg-card p-8 text-card-foreground sm:p-10 data-featured:border-transparent data-featured:bg-primary data-featured:text-primary-foreground"
            >
                <Heading
                    as="h3"
                    class="mb-0 text-2xl font-semibold text-current"
                >
                    {item.title}
                </Heading>
                <p
                    class="mt-3 max-w-md text-pretty text-muted-foreground group-data-featured/card:text-primary-foreground/85"
                >
                    {item.description}
                </p>
                <ActionButton
                    href={item.link.href}
                    size="lg"
                    variant={item.link.variant ??
                        (item.featured ? 'secondary' : 'default')}
                    effect={item.link.effect ?? 'none'}
                    class="mt-8 self-start"
                >
                    {item.link.label}
                </ActionButton>
            </li>
        {/each}
    </ul>
</section>
