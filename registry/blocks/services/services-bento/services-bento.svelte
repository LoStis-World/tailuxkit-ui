<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ServicesBentoVisual = 'chart' | 'type' | 'screen' | 'plan';

    export type ServicesBentoItem = {
        title: string;
        description: string;
        visual: ServicesBentoVisual;
        href?: string;
    };

    export type ServicesBentoProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        items?: ServicesBentoItem[];
        cta?: { title: string; label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Services',
        title = 'Four disciplines, one studio',
        items = [
            {
                title: 'Strategy',
                description:
                    'Research and a plan you can act on the week after.',
                visual: 'chart',
                href: '#',
            },
            {
                title: 'Identity',
                description: 'Logo, type, color and a voice that fits.',
                visual: 'type',
                href: '#',
            },
            {
                title: 'Digital',
                description:
                    'Websites and apps, designed and built in one team.',
                visual: 'screen',
                href: '#',
            },
            {
                title: 'Spaces',
                description:
                    'Signage and interiors that carry the brand into the room.',
                visual: 'plan',
                href: '#',
            },
        ],
        cta = {
            title: 'Not sure where to start?',
            label: 'Book a free call',
            href: '#',
        },
        class: className,
        ...restProps
    }: ServicesBentoProps = $props();

    const spans = [
        'lg:col-span-4',
        'lg:col-span-2',
        'lg:col-span-2',
        'lg:col-span-2',
    ];
</script>

{#snippet visual(kind: ServicesBentoVisual)}
    <div
        aria-hidden="true"
        class="relative h-48 overflow-clip rounded-[calc(var(--radius)*1.5)] bg-muted"
    >
        {#if kind === 'chart'}
            <div class="absolute inset-x-6 bottom-0 flex h-36 items-end gap-2">
                {#each [38, 54, 46, 70, 62, 88, 76, 100] as height, i (i)}
                    <span
                        style:--i={i}
                        style:height="{height}%"
                        class={cn(
                            'flex-1 origin-bottom rounded-t-md motion-safe:scale-y-80 motion-safe:transition-transform motion-safe:delay-[calc(var(--i)*30ms*var(--motion-tempo,1))] motion-safe:duration-[calc(700ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] motion-safe:group-hover:scale-y-100 motion-safe:group-has-focus-visible:scale-y-100',
                            i === 5 ? 'bg-primary' : 'bg-foreground/15',
                        )}
                    ></span>
                {/each}
            </div>
        {:else if kind === 'type'}
            <div
                class="absolute inset-0 flex items-center justify-between px-6"
            >
                <span
                    class="font-heading text-7xl font-semibold tracking-tight transition-transform duration-[calc(700ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] group-hover:-rotate-6 group-has-focus-visible:-rotate-6 motion-reduce:transition-none"
                >
                    Aa
                </span>
                <span class="flex flex-col gap-1.5">
                    <span class="size-6 rounded-full bg-primary"></span>
                    <span class="size-6 rounded-full bg-foreground"></span>
                    <span class="size-6 rounded-full border bg-background"
                    ></span>
                </span>
            </div>
        {:else if kind === 'screen'}
            <div
                class="absolute inset-x-6 top-6 -bottom-2 rounded-t-lg border bg-background shadow-sm transition-transform duration-[calc(700ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] group-hover:-translate-y-3 group-has-focus-visible:-translate-y-3 motion-reduce:transition-none"
            >
                <div class="flex gap-1 border-b px-2 py-1.5">
                    <span class="size-1.5 rounded-full bg-foreground/20"></span>
                    <span class="size-1.5 rounded-full bg-foreground/20"></span>
                    <span class="size-1.5 rounded-full bg-foreground/20"></span>
                </div>
                <div class="grid gap-1.5 p-3">
                    <span class="h-2 w-2/3 rounded-full bg-foreground/20"
                    ></span>
                    <span class="h-2 w-1/2 rounded-full bg-foreground/10"
                    ></span>
                    <span class="mt-2 h-10 rounded-md bg-primary/20"></span>
                </div>
            </div>
        {:else}
            <div
                class="absolute inset-0 bg-[linear-gradient(var(--border)_1px,transparent_1px),linear-gradient(90deg,var(--border)_1px,transparent_1px)] bg-size-[1.25rem_1.25rem] bg-center"
            ></div>
            <div
                class="absolute inset-y-6 start-8 end-8 rounded-md border-2 border-foreground/60"
            >
                <span
                    class="absolute inset-y-0 start-1/3 w-0.5 bg-foreground/60"
                ></span>
                <span
                    class="absolute start-1/3 end-0 top-1/2 h-0.5 bg-foreground/60"
                ></span>
                <span
                    class="absolute end-4 bottom-3 size-4 rounded-full bg-primary transition-transform duration-[calc(700ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] group-hover:-translate-x-16 group-has-focus-visible:-translate-x-16 motion-reduce:transition-none"
                ></span>
            </div>
        {/if}
    </div>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="services-bento"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>
    <ul role="list" class="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {#each items as item, i (item.title)}
            <li
                data-tlxk="services-bento-item"
                class={cn(
                    'group relative flex flex-col gap-6 rounded-[calc(var(--radius)*2.5)] border bg-card p-3 pb-6 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring',
                    spans[i % spans.length],
                )}
            >
                {@render visual(item.visual)}
                <div class="px-3">
                    <Heading as="h3" class="mb-0 text-2xl">
                        {#if item.href}
                            <a
                                href={item.href}
                                class="outline-none after:absolute after:inset-0"
                            >
                                {item.title}
                            </a>
                        {:else}
                            {item.title}
                        {/if}
                    </Heading>
                    <p class="mt-1.5 text-pretty text-muted-foreground">
                        {item.description}
                    </p>
                </div>
            </li>
        {/each}
        {#if cta}
            <li
                class="flex flex-col justify-between gap-6 rounded-[calc(var(--radius)*2.5)] bg-primary p-6 text-primary-foreground sm:col-span-2 lg:col-span-2"
            >
                <p
                    class="font-heading text-2xl font-semibold tracking-tight text-balance"
                >
                    {cta.title}
                </p>
                <Button
                    size="lg"
                    href={cta.href}
                    class="w-fit bg-primary-foreground text-primary hover:bg-primary-foreground/90 focus-visible:ring-primary-foreground/60"
                >
                    {cta.label}
                </Button>
            </li>
        {/if}
    </ul>
</section>
