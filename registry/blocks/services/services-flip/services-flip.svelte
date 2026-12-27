<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesFlipItem = {
        name: string;
        teaser: string;
        description: string;
        deliverables?: string[];
        href?: string;
    };

    export type ServicesFlipProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        items?: ServicesFlipItem[];
        linkLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Services',
        title = 'Four things we do well',
        description = 'Point at a card, or tab to it, to turn it over.',
        items = [
            {
                name: 'Strategy',
                teaser: 'What the site is for',
                description:
                    'Two workshops and a short written plan your whole team can agree on.',
                deliverables: [
                    'Goals and measures',
                    'Page list',
                    'Tone of voice',
                ],
                href: '#',
            },
            {
                name: 'Design',
                teaser: 'How it looks and reads',
                description:
                    'Layouts for every page type, designed on phones first and tested with real people.',
                deliverables: ['Design system', 'Page layouts', 'Prototype'],
                href: '#',
            },
            {
                name: 'Build',
                teaser: 'Fast, and yours to edit',
                description:
                    'A quick site on a CMS your team can run alone, with no lock-in.',
                deliverables: ['CMS setup', 'Training', 'Launch'],
                href: '#',
            },
            {
                name: 'Care',
                teaser: 'After launch',
                description:
                    'Updates, backups and a few hours a month for changes you ask for.',
                deliverables: [
                    'Monthly updates',
                    'Backups',
                    'Two hours of work',
                ],
                href: '#',
            },
        ],
        linkLabel = 'More about {name}',
        class: className,
        ...restProps
    }: ServicesFlipProps = $props();

    const flip =
        '[@media(hover:hover)]:group-hover/card:rotate-y-180 [@media(hover:hover)]:group-focus-within/card:rotate-y-180';
</script>

<section
    bind:this={ref}
    data-tlxk="services-flip"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-14 max-w-2xl">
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

    <ul role="list" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {#each items as item, i (item.name)}
            <li
                data-tlxk="services-flip-card"
                class="group/card perspective-[1200px]"
            >
                <div
                    class={cn(
                        'grid h-full gap-px transition-transform duration-[calc(700ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] transform-3d motion-reduce:transition-none',
                        '[@media(hover:hover)]:min-h-80 [@media(hover:hover)]:gap-0',
                        flip,
                    )}
                >
                    <div
                        class={cn(
                            'flex flex-col rounded-[calc(var(--radius)*3)] border bg-card p-6 text-card-foreground backface-hidden [@media(hover:none)]:rounded-b-none',
                            '[@media(hover:hover)]:[grid-area:1/1]',
                        )}
                    >
                        <span
                            aria-hidden="true"
                            class="text-sm text-muted-foreground tabular-nums"
                        >
                            {String(i + 1).padStart(2, '0')}
                        </span>
                        <Heading as="h3" class="mt-auto mb-0 pt-10 text-2xl">
                            {item.name}
                        </Heading>
                        <p class="mt-2 text-muted-foreground">{item.teaser}</p>
                    </div>
                    <div
                        class={cn(
                            'flex flex-col rounded-[calc(var(--radius)*3)] bg-primary p-6 text-primary-foreground backface-hidden',
                            '[@media(hover:hover)]:[grid-area:1/1] [@media(hover:hover)]:rotate-y-180 [@media(hover:none)]:rounded-t-none',
                        )}
                    >
                        <p class="text-pretty">{item.description}</p>
                        {#if item.deliverables?.length}
                            <ul
                                role="list"
                                class="mt-5 space-y-1.5 text-sm text-primary-foreground/80"
                            >
                                {#each item.deliverables as deliverable (deliverable)}
                                    <li class="flex gap-2">
                                        <span aria-hidden="true">+</span>
                                        {deliverable}
                                    </li>
                                {/each}
                            </ul>
                        {/if}
                        {#if item.href}
                            <a
                                href={item.href}
                                class="mt-auto inline-flex items-center gap-2 self-start rounded-sm pt-6 text-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-primary-foreground/50"
                            >
                                {linkLabel.replace('{name}', item.name)}
                                <span aria-hidden="true">→</span>
                            </a>
                        {/if}
                    </div>
                </div>
            </li>
        {/each}
    </ul>
</section>
