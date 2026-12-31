<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type StepsTabsLink = { label: string; href: string };

    export type StepsTabsStep = {
        label: string;
        title: string;
        description: string;
        link?: StepsTabsLink;
    };

    export type StepsTabsProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        accent?: string;
        steps?: StepsTabsStep[];
        legend?: string;
        media?: Snippet<[step: StepsTabsStep, index: number]>;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        eyebrow = 'How it works',
        title = 'Open your shop',
        accent = 'in four steps.',
        steps = [
            {
                label: 'Add products',
                title: 'Add what you sell',
                description:
                    'Drop in photos, write a line or two and set a price. Variants like size and color take one click each.',
                link: { label: 'See an example shop', href: '#' },
            },
            {
                label: 'Pick a look',
                title: 'Choose a theme and make it yours',
                description:
                    'Start from one of twelve themes, then change fonts, colors and the order of sections until it looks like your brand.',
                link: { label: 'Browse themes', href: '#' },
            },
            {
                label: 'Set up shipping',
                title: 'Tell us where you ship',
                description:
                    'Choose countries and carriers once. Labels print from the order page and tracking links go out on their own.',
                link: { label: 'Shipping options', href: '#' },
            },
            {
                label: 'Go live',
                title: 'Open the doors',
                description:
                    'Connect your domain, switch the shop to public and share the link. We send you a note when the first order arrives.',
                link: { label: 'Start your shop', href: '#' },
            },
        ],
        legend = 'Steps',
        media,
        class: className,
        ...restProps
    }: StepsTabsProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="steps-tabs"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" display class="mb-0">
            {title}
            {#if accent}
                <span class="block text-primary-text">{accent}</span>
            {/if}
        </Heading>
    </div>

    <fieldset class="mt-10 flex flex-wrap gap-2">
        <legend class="sr-only">{legend}</legend>
        {#each steps as step, i (step.label)}
            <input
                type="radio"
                name="{uid}-step"
                id="{uid}-{i}"
                value={i}
                checked={i === 0}
                class="sr-only"
            />
            <label
                for="{uid}-{i}"
                data-tlxk="steps-tabs-tab"
                class="inline-flex cursor-pointer items-center gap-3 rounded-full bg-muted py-1.5 ps-1.5 pe-5 font-medium transition-colors duration-300 hover:bg-foreground/12 [:checked+&]:bg-primary [:checked+&]:text-primary-foreground [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                <span
                    aria-hidden="true"
                    class="grid size-9 place-items-center rounded-full bg-background text-sm text-foreground tabular-nums"
                >
                    {i + 1}
                </span>
                {step.label}
            </label>
            <div
                data-tlxk="steps-tabs-panel"
                class="order-1 mt-8 hidden basis-full transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:translate-x-6 motion-safe:starting:opacity-0 gap-8 [:checked+label+&]:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-end lg:gap-12"
            >
                <div class="flex flex-col items-start md:pb-4">
                    <Heading as="h3" class="mb-0">{step.title}</Heading>
                    <p class="mt-3 max-w-md text-pretty text-muted-foreground">
                        {step.description}
                    </p>
                    {#if step.link}
                        <Button
                            size="lg"
                            href={step.link.href}
                            class="group/link mt-7 rounded-full"
                        >
                            {step.link.label}
                            <span
                                aria-hidden="true"
                                class="transition-[translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/link:translate-x-1 motion-reduce:transition-none"
                            >
                                →
                            </span>
                        </Button>
                    {/if}
                </div>
                <div
                    style:background-color="oklch({30 + (i % 4) * 5}% 0 0)"
                    class="min-h-0 aspect-16/9 overflow-clip rounded-[calc(var(--radius)*2.5)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {@render media?.(step, i)}
                </div>
            </div>
        {/each}
    </fieldset>
</section>
