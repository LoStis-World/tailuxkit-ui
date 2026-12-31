<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesFlipItem = {
        name: string;
        teaser: string;
        description: string;
        deliverables?: string[];
        href?: string;
        image?: PictureSource;
        alt?: string;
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
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Services',
        title = 'Four things we do well',
        description = 'From the first workshop to the years after launch.',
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
        linkLabel = 'See projects',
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
            <p class="mt-4 text-pretty text-muted-foreground">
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
                        'grid h-full gap-px transition-transform duration-[calc(800ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] transform-3d motion-reduce:transition-none',
                        '[@media(hover:hover)]:min-h-[27rem] [@media(hover:hover)]:gap-0',
                        flip,
                    )}
                >
                    <div
                        class={cn(
                            'flex flex-col rounded-[calc(var(--radius)*3)] bg-muted p-3 backface-hidden [@media(hover:none)]:rounded-b-none',
                            '[@media(hover:hover)]:col-start-1 [@media(hover:hover)]:row-start-1',
                        )}
                    >
                        {#if item.image}
                            <Picture
                                box={0.65}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 15}rem, (min-width: 64rem) ${zoom * 21}vw, (min-width: 48rem) 62vw, 122vw`}
                                src={item.image}
                                alt={item.alt ?? ''}
                                loading="lazy"
                                class="min-h-40 w-full flex-1 basis-0 rounded-[calc(var(--radius)*2)] object-cover"
                            />
                        {:else}
                            <div
                                aria-hidden="true"
                                style:--shade="{14 + (i % 4) * 5}%"
                                class="min-h-40 flex-1 rounded-[calc(var(--radius)*2)] bg-[color-mix(in_oklab,var(--foreground)_var(--shade),var(--background))]"
                            ></div>
                        {/if}
                        <div class="px-3 pt-5 pb-3">
                            <Heading as="h3" class="mb-0 text-2xl">
                                {item.name}
                            </Heading>
                            <p class="mt-1 text-muted-foreground">
                                {item.teaser}
                            </p>
                        </div>
                    </div>
                    <div
                        class={cn(
                            'flex flex-col rounded-[calc(var(--radius)*3)] bg-primary p-6 text-primary-foreground backface-hidden',
                            '[@media(hover:hover)]:col-start-1 [@media(hover:hover)]:row-start-1 [@media(hover:hover)]:rotate-y-180 [@media(hover:none)]:rounded-t-none',
                        )}
                    >
                        <p class="text-pretty">{item.description}</p>
                        {#if item.deliverables?.length}
                            <ul
                                role="list"
                                class="mt-6 divide-y divide-primary-foreground/25 border-t border-primary-foreground/25"
                            >
                                {#each item.deliverables as deliverable (deliverable)}
                                    <li class="py-2.5">{deliverable}</li>
                                {/each}
                            </ul>
                        {/if}
                        {#if item.href}
                            <div class="mt-auto pt-6">
                                <Button
                                    size="lg"
                                    href={item.href}
                                    class="w-fit bg-primary-foreground text-primary hover:bg-primary-foreground/90 focus-visible:ring-primary-foreground/50"
                                >
                                    {linkLabel.replace('{name}', item.name)}
                                    {#if !linkLabel.includes('{name}')}
                                        <span class="sr-only">
                                            : {item.name}
                                        </span>
                                    {/if}
                                </Button>
                            </div>
                        {/if}
                    </div>
                </div>
            </li>
        {/each}
    </ul>
</section>
