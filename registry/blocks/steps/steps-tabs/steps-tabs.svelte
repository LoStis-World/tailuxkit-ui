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
    class={cn('mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p
                class="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase"
            >
                <span aria-hidden="true" class="h-px w-8 bg-primary"></span>
                {eyebrow}
            </p>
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
                class="inline-flex cursor-pointer items-center gap-2.5 rounded-full border py-1.5 ps-1.5 pe-4 text-sm font-medium transition-colors hover:bg-muted [:checked+&]:border-transparent [:checked+&]:bg-primary [:checked+&]:text-primary-foreground [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                <span
                    aria-hidden="true"
                    class="grid size-7 place-items-center rounded-full bg-muted text-xs text-foreground tabular-nums"
                >
                    {i + 1}
                </span>
                {step.label}
            </label>
            <div
                data-tlxk="steps-tabs-panel"
                class="order-1 mt-6 hidden basis-full gap-8 [:checked+label+&]:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:items-end lg:gap-12"
            >
                <div class="flex flex-col items-start md:pb-4">
                    <Heading as="h3" class="mb-0">{step.title}</Heading>
                    <p class="mt-3 max-w-md text-pretty text-muted-foreground">
                        {step.description}
                    </p>
                    {#if step.link}
                        <Button
                            href={step.link.href}
                            class="mt-6 rounded-full px-4"
                        >
                            {step.link.label}
                            <span aria-hidden="true">→</span>
                        </Button>
                    {/if}
                </div>
                <div
                    style:background-color="oklch({30 + (i % 4) * 5}% 0 0)"
                    class="aspect-16/9 overflow-clip rounded-[calc(var(--radius)*2)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
                >
                    {@render media?.(step, i)}
                </div>
            </div>
        {/each}
    </fieldset>
</section>
