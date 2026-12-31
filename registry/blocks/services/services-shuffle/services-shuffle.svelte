<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesShuffleItem = {
        title: string;
        description?: string;
        price?: string;
        includes?: string[];
        image?: PictureSource;
        alt?: string;
        href?: string;
    };

    export type ServicesShuffleProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        legend?: string;
        linkLabel?: string;
        items?: ServicesShuffleItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Workshop',
        title = 'Bring the bike, pick the job',
        description = 'Four things we do every day. Each one has a fixed price, so you know the bill before we start.',
        legend = 'Choose a job',
        linkLabel = 'Book this',
        items = [
            {
                title: 'Tune-up',
                description:
                    'Gears and brakes adjusted, chain cleaned, every bolt checked. Most bikes are ready the same afternoon.',
                price: 'From 65',
                includes: ['Gears', 'Brakes', 'Chain', 'Safety check'],
                href: '#',
            },
            {
                title: 'Wheel build',
                description:
                    'A new wheel laced by hand around the hub you choose, trued and tensioned twice.',
                price: 'From 140',
                includes: ['Hub of your choice', 'Hand-laced', 'Second truing'],
                href: '#',
            },
            {
                title: 'Fitting',
                description:
                    'An hour on the stand with you on the bike. Saddle, bars and cleats moved until nothing hurts.',
                price: '90',
                includes: [
                    'Saddle height',
                    'Reach',
                    'Cleats',
                    'Notes to take home',
                ],
                href: '#',
            },
            {
                title: 'Winter storage',
                description:
                    'We keep the bike dry from November to March and hand it back serviced, with fresh tyres if it needs them.',
                price: '120 a season',
                includes: ['Dry room', 'Spring service', 'Pick-up in town'],
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: ServicesShuffleProps = $props();

    const uid = $props.id();

    let picked = $state<number[]>([]);
    const stack = $derived([
        ...new Set([
            ...picked.filter((i) => i < items.length),
            ...items.keys(),
        ]),
    ]);
    const cards = $state<(HTMLElement | null)[]>([]);

    function choose(index: number) {
        const card = cards[index];
        const from = card && getComputedStyle(card);

        picked = [index, ...picked.filter((i) => i !== index)];

        if (
            !card ||
            !from ||
            matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        const side = from.direction === 'rtl' ? -1 : 1;
        const below = Number(from.zIndex) || 0;

        card.animate(
            [
                { translate: from.translate, scale: from.scale, zIndex: below },
                {
                    translate: `${side * 62}% -0.5rem`,
                    rotate: `${side * 6}deg`,
                    scale: '1',
                    zIndex: below,
                    offset: 0.45,
                },
                {
                    translate: `${side * 58}% -0.5rem`,
                    rotate: `${side * 5}deg`,
                    zIndex: items.length + 1,
                    offset: 0.5,
                },
                {
                    translate: '0px 0px',
                    rotate: '0deg',
                    scale: '1',
                    zIndex: items.length + 1,
                },
            ],
            { duration: 620, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        );
    }
</script>

<section
    bind:this={ref}
    data-tlxk="services-shuffle"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn(
        'mx-auto max-w-6xl overflow-x-clip px-4 py-16 sm:px-6 sm:py-24',
        className,
    )}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-3 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading id="{uid}-title" as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <div
        class="mt-12 grid items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-16"
    >
        <fieldset data-tlxk="services-shuffle-tabs">
            <legend class="sr-only">{legend}</legend>
            <div class="flex flex-wrap gap-2 md:flex-col md:gap-1">
                {#each items as item, i (i)}
                    <label
                        class="group/tab flex cursor-pointer items-baseline gap-4 rounded-full border min-h-11 px-5 py-2 transition-colors has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 md:rounded-none md:border-0 md:border-b md:bg-transparent md:px-0 md:py-4 md:has-checked:border-foreground md:has-checked:bg-transparent md:has-checked:text-foreground"
                    >
                        <input
                            type="radio"
                            name="{uid}-job"
                            checked={stack[0] === i}
                            onchange={() => choose(i)}
                            class="sr-only"
                        />
                        <span
                            class="font-heading font-medium md:text-2xl md:font-semibold md:tracking-tight md:text-muted-foreground md:transition-colors md:group-hover/tab:text-foreground md:group-has-checked/tab:text-foreground"
                        >
                            {item.title}
                        </span>
                        {#if item.price}
                            <span
                                class="ms-auto text-muted-foreground tabular-nums max-md:hidden"
                            >
                                {item.price}
                            </span>
                        {/if}
                    </label>
                {/each}
            </div>
        </fieldset>

        <div data-tlxk="services-shuffle-stack" class="grid pt-8">
            {#each items as item, i (i)}
                {const depth = $derived(stack.indexOf(i))}
                <article
                    bind:this={cards[i]}
                    data-tlxk="services-shuffle-card"
                    data-front={depth === 0 ? '' : undefined}
                    inert={depth > 0}
                    aria-hidden={depth > 0 ? 'true' : undefined}
                    style:--depth={Math.min(depth, 3)}
                    style:z-index={items.length - depth}
                    class="flex origin-top flex-col overflow-hidden rounded-[calc(var(--radius)*2)] border bg-card text-card-foreground shadow-sm col-start-1 row-start-1 scale-[calc(1-var(--depth)*0.05)] translate-y-[calc(var(--depth)*-0.9rem)] motion-safe:transition-[translate,scale,opacity] motion-safe:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] {depth >
                    2
                        ? 'opacity-0'
                        : ''}"
                >
                    {#if item.image}
                        <Picture
                            box={16 / 9}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 39}rem, (min-width: 48rem) ${zoom * 54}vw, ${zoom * 92}vw`}
                            src={item.image}
                            alt={item.alt ?? ''}
                            loading="lazy"
                            class="aspect-video w-full object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            style:--shade="{14 + (i % 4) * 5}%"
                            class="aspect-video bg-[color-mix(in_oklab,var(--foreground)_var(--shade),var(--background))]"
                        ></div>
                    {/if}
                    <div class="flex flex-1 flex-col p-6 sm:p-8">
                        <div class="flex items-baseline justify-between gap-4">
                            <Heading
                                as="h3"
                                class="mb-0 text-2xl font-semibold tracking-tight"
                            >
                                {item.title}
                            </Heading>
                            {#if item.price}
                                <p
                                    class="shrink-0 text-muted-foreground tabular-nums"
                                >
                                    {item.price}
                                </p>
                            {/if}
                        </div>
                        {#if item.description}
                            <p class="mt-4 text-pretty">{item.description}</p>
                        {/if}
                        {#if item.includes?.length}
                            <ul
                                role="list"
                                class="mt-6 grid gap-x-8 border-t sm:grid-cols-2"
                            >
                                {#each item.includes as point (point)}
                                    <li class="border-b py-3">
                                        {point}
                                    </li>
                                {/each}
                            </ul>
                        {/if}
                        {#if item.href}
                            <Button
                                size="lg"
                                href={item.href}
                                class="mt-8 w-fit bg-foreground text-background hover:bg-foreground/85"
                            >
                                {linkLabel}<span class="sr-only">
                                    : {item.title}
                                </span>
                            </Button>
                        {/if}
                    </div>
                </article>
            {/each}
        </div>
    </div>
</section>
