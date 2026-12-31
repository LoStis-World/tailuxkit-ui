<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type {
        HeadingLabelVariant,
        HeadingLevel,
    } from '@/components/heading';

    export type SectionHeadingProps = WithElementRef<
        Omit<HTMLAttributes<HTMLElement>, 'title'>
    > & {
        title: string;
        label?: string;
        labelVariant?: HeadingLabelVariant;
        description?: string;
        link?: { label: string; href: string };
        actions?: Snippet;
        as?: HeadingLevel;
        display?: boolean;
        align?: 'start' | 'center';
        headingId?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title,
        label,
        labelVariant = 'pill',
        description,
        link,
        actions,
        as = 'h2',
        display = true,
        align = 'start',
        headingId,
        class: className,
        ...restProps
    }: SectionHeadingProps = $props();
</script>

<header
    bind:this={ref}
    data-tlxk="section-heading"
    data-align={align}
    {...restProps}
    class={cn(
        'group/section-heading flex flex-col items-start gap-6 data-[align=center]:items-center data-[align=center]:text-center md:data-[align=start]:flex-row md:data-[align=start]:items-end md:data-[align=start]:justify-between md:data-[align=start]:gap-12',
        className,
    )}
>
    <div
        class="flex min-w-0 flex-col items-start group-data-[align=center]/section-heading:items-center"
    >
        {#if label}
            <Heading.Label size="xs" variant={labelVariant} class="mb-4">
                {label}
            </Heading.Label>
        {/if}
        <Heading {as} {display} id={headingId} class="mb-0 max-w-[20ch]">
            {title}
        </Heading>
        {#if description}
            <p
                class="mt-4 max-w-[60ch] text-lg text-pretty text-muted-foreground"
            >
                {description}
            </p>
        {/if}
    </div>

    {#if actions || link}
        <div
            data-tlxk="section-heading-actions"
            class="flex shrink-0 flex-wrap gap-3"
        >
            {#if actions}
                {@render actions()}
            {:else if link}
                <Button href={link.href} variant="outline" class="group/link">
                    {link.label}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        class="-me-[0.2rem] transition-transform group-hover/link:translate-x-0.5 motion-reduce:transition-none rtl:-scale-x-100"
                    >
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                </Button>
            {/if}
        </div>
    {/if}
</header>
