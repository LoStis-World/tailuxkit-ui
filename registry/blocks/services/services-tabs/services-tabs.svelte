<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesTabsItem = {
        title: string;
        description: string;
        deliverables: string[];
        duration?: string;
        image?: string;
        alt?: string;
        href?: string;
    };

    export type ServicesTabsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        legend?: string;
        deliverablesLabel?: string;
        linkLabel?: string;
        items?: ServicesTabsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Services',
        title = 'What we can do for you',
        legend = 'Choose a service',
        deliverablesLabel = 'You get',
        linkLabel = 'See projects',
        items = [
            {
                title: 'Strategy',
                description:
                    'Interviews with your team and customers, a look at the competition and a short plan you can act on the week after.',
                deliverables: [
                    'Interview summary',
                    'Positioning',
                    'Six-month plan',
                ],
                duration: '3 weeks',
                href: '#',
            },
            {
                title: 'Identity',
                description:
                    'Logo, type, color and tone of voice, delivered as a guide with templates for slides, documents and social posts.',
                deliverables: ['Logo and type', 'Brand guide', 'Templates'],
                duration: '6 weeks',
                href: '#',
            },
            {
                title: 'Digital',
                description:
                    'Design and development in one team, tested on real phones, with a CMS your marketing team can use without us.',
                deliverables: ['Design system', 'Website', 'CMS training'],
                duration: '8 to 12 weeks',
                href: '#',
            },
            {
                title: 'Spaces',
                description:
                    'Signage, wayfinding and interiors that carry the brand from the screen into the room.',
                deliverables: [
                    'Signage plan',
                    'Interior concept',
                    'Supplier files',
                ],
                duration: '6 weeks',
                href: '#',
            },
        ],
        class: className,
        ...restProps
    }: ServicesTabsProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="services-tabs"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>

    <fieldset
        style:--count={items.length}
        class="grid gap-x-12 md:grid-cols-[16rem_minmax(0,1fr)] md:grid-rows-[repeat(var(--count),auto)_1fr]"
    >
        <legend class="sr-only">{legend}</legend>
        {#each items as item, i (item.title)}
            <input
                type="radio"
                name="{uid}-service"
                id="{uid}-{i}"
                checked={i === 0}
                class="sr-only"
            />
            <label
                for="{uid}-{i}"
                data-tlxk="services-tabs-tab"
                style:grid-row={i + 1}
                class="font-heading flex cursor-pointer items-baseline gap-4 border-s-2 border-border py-3 ps-5 text-2xl font-semibold tracking-tight text-muted-foreground transition-colors hover:text-foreground sm:text-3xl [:checked+&]:border-primary [:checked+&]:text-foreground [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                <span class="text-xs font-normal tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                </span>
                {item.title}
            </label>
            <div
                data-tlxk="services-tabs-panel"
                class="mt-8 hidden gap-8 md:col-start-2 md:mt-0 md:[grid-row:1/-1] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] [:checked+label+&]:grid"
            >
                <div class="flex flex-col">
                    <Heading
                        as="h3"
                        class="mb-0 text-2xl font-semibold tracking-tight"
                    >
                        {item.title}
                    </Heading>
                    {#if item.duration}
                        <p class="mt-1 text-sm text-muted-foreground">
                            {item.duration}
                        </p>
                    {/if}
                    <p class="mt-4 text-lg text-pretty">{item.description}</p>
                    <p
                        class="mt-6 text-xs font-medium tracking-wide text-muted-foreground uppercase"
                    >
                        {deliverablesLabel}
                    </p>
                    <ul role="list" class="mt-2 flex flex-wrap gap-1.5">
                        {#each item.deliverables as deliverable (deliverable)}
                            <li class="rounded-full border px-3 py-1 text-sm">
                                {deliverable}
                            </li>
                        {/each}
                    </ul>
                    {#if item.href}
                        <a
                            href={item.href}
                            class="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background outline-none hover:bg-foreground/85 focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {linkLabel}<span class="sr-only">
                                : {item.title}
                            </span>
                        </a>
                    {/if}
                </div>
                {#if item.image}
                    <img
                        src={item.image}
                        alt={item.alt ?? ''}
                        loading="lazy"
                        class="aspect-4/5 w-full rounded-[calc(var(--radius)*2)] object-cover"
                    />
                {:else}
                    <div
                        aria-hidden="true"
                        class="aspect-4/5 w-full rounded-[calc(var(--radius)*2)] bg-foreground/10 max-lg:hidden"
                    ></div>
                {/if}
            </div>
        {/each}
    </fieldset>
</section>
