<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesTabsItem = {
        title: string;
        description: string;
        deliverables: string[];
        duration?: string;
        image?: PictureSource;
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
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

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
        class="relative isolate grid [--round:min(calc(var(--radius,0.625rem)*2.4),1.75rem)] [anchor-scope:--services-tabs] before:absolute before:-z-1 before:hidden before:box-content before:h-[anchor-size(--services-tabs_height,0px)] before:rounded-(--round) before:bg-muted before:[inset:anchor(--services-tabs_top,0)_anchor(--services-tabs_right,0)_auto_anchor(--services-tabs_left,0)] supports-[anchor-scope:--a]:before:block motion-safe:before:transition-[top,height] motion-safe:before:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] md:[clip-path:inset(0)] md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-[repeat(var(--count),auto)_1fr] md:before:mt-[calc(var(--round)*-1)] md:before:py-(--round) md:before:mr-[calc(var(--round)*-1)] md:before:rounded-none md:before:[background:radial-gradient(circle_at_0_0,transparent_calc(var(--round)-0.5px),var(--muted)_var(--round))_right_calc(var(--round)-1px)_top/calc(var(--round)+1px)_calc(var(--round)+1px)_no-repeat,radial-gradient(circle_at_0_100%,transparent_calc(var(--round)-0.5px),var(--muted)_var(--round))_right_calc(var(--round)-1px)_bottom/calc(var(--round)+1px)_calc(var(--round)+1px)_no-repeat,radial-gradient(closest-side,var(--muted)_calc(100%-0.5px),transparent)_left_top_var(--round)/calc(var(--round)*2)_calc(var(--round)*2)_no-repeat,radial-gradient(closest-side,var(--muted)_calc(100%-0.5px),transparent)_left_bottom_var(--round)/calc(var(--round)*2)_calc(var(--round)*2)_no-repeat,linear-gradient(var(--muted),var(--muted))_left_center/calc(var(--round)*2)_calc(100%-var(--round)*4)_no-repeat,linear-gradient(var(--muted),var(--muted))_right_center/calc(100%-var(--round))_calc(100%-var(--round)*2)_no-repeat,linear-gradient(var(--muted),var(--muted))_right_top/var(--round)_100%_no-repeat]"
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
                class="cursor-pointer rounded-(--round) px-5 py-3 font-heading text-xl font-semibold tracking-tight text-muted-foreground transition-colors hover:text-foreground md:rounded-e-none md:px-8 md:py-5 md:text-2xl [:checked+&]:text-foreground [:checked+&]:[anchor-name:--services-tabs] not-supports-[anchor-scope:--a]:[:checked+&]:bg-muted md:not-supports-[anchor-scope:--a]:[:checked+&]:shadow-[var(--round)_0_0_var(--muted)] [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50 [:focus-visible+&]:ring-inset"
            >
                {item.title}
            </label>
            <div
                data-tlxk="services-tabs-panel"
                style:--i={i}
                class="invisible relative col-start-1 row-start-[calc(var(--count)+1)] mt-3 flex flex-col p-3 before:absolute before:inset-0 before:-z-1 before:rounded-(--round) before:bg-muted has-[~:checked]:[--before:1] motion-safe:transition-[visibility] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] md:col-start-2 md:row-span-full md:row-start-1 md:mt-0 [:checked+label+&]:visible [:checked+label+&]:[--on:1]"
            >
                <div
                    class="relative aspect-video min-h-0 overflow-clip rounded-[max(0px,calc(var(--round)-0.75rem))]"
                >
                    {#if item.image}
                        <Picture
                            box={1.5}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 40}rem, (min-width: 48rem) ${zoom * 55}vw, ${zoom * 86}vw`}
                            src={item.image}
                            alt={item.alt ?? ''}
                            loading="lazy"
                            class="[clip-path:inset(calc((1-max(var(--on,0),var(--before,0)))*100%)_0_0_0)] motion-safe:transition-[clip-path] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] size-full object-cover"
                        />
                    {:else}
                        <div
                            aria-hidden="true"
                            class="[clip-path:inset(calc((1-max(var(--on,0),var(--before,0)))*100%)_0_0_0)] motion-safe:transition-[clip-path] motion-safe:duration-[calc(600ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] size-full bg-[color-mix(in_oklab,var(--foreground)_calc(12%+var(--i)*5%),var(--background))] dark:bg-[color-mix(in_oklab,var(--foreground)_calc(22%+var(--i)*5%),var(--background))]"
                        ></div>
                    {/if}
                </div>
                <div
                    class="grid grow gap-x-10 gap-y-6 p-5 pt-7 opacity-(--on,0) motion-safe:translate-y-[calc((1-var(--on,0))*(1-2*var(--before,0))*0.75rem)] motion-safe:transition-[translate,opacity] motion-safe:duration-[calc((150ms+350ms*var(--on,0))*var(--motion-tempo,1))] motion-safe:delay-[calc(var(--on,0)*150ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] lg:grid-cols-2"
                >
                    <Heading as="h3" class="sr-only">{item.title}</Heading>
                    <div class="flex flex-col items-start gap-6">
                        <p class="text-pretty">{item.description}</p>
                        {#if item.href}
                            <Button
                                size="lg"
                                href={item.href}
                                class="mt-auto bg-foreground text-background hover:bg-foreground/85"
                            >
                                {linkLabel}<span class="sr-only">
                                    : {item.title}
                                </span>
                            </Button>
                        {/if}
                    </div>
                    <div>
                        <p
                            class="flex items-baseline justify-between gap-4 pb-3 font-medium"
                        >
                            {deliverablesLabel}
                            {#if item.duration}
                                <span class="font-normal text-muted-foreground">
                                    {item.duration}
                                </span>
                            {/if}
                        </p>
                        <ul
                            role="list"
                            class="divide-y divide-foreground/10 border-t border-foreground/10"
                        >
                            {#each item.deliverables as deliverable (deliverable)}
                                <li class="py-3">{deliverable}</li>
                            {/each}
                        </ul>
                    </div>
                </div>
            </div>
        {/each}
    </fieldset>
</section>
