<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaTabLink = { label: string; href: string };

    export type CtaTabProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        tab?: string;
        title?: string;
        description?: string;
        primary?: CtaTabLink;
        secondary?: CtaTabLink;
        actions?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        tab = 'Five minutes a day',
        title = 'Order your first coffee in Italian by Friday',
        description = 'Short lessons that fit between two stops on the bus. The first week is free, and you can stop at any time.',
        primary = { label: 'Start the free week', href: '#' },
        secondary = { label: 'See the courses', href: '#' },
        actions,
        class: className,
        ...restProps
    }: CtaTabProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-tab"
    {...restProps}
    class={cn(
        'mx-auto max-w-6xl px-4 py-16 [--tab-h:3.25rem] [--tab-r:1rem] [--tab-w:15rem] sm:px-6 sm:py-24',
        className,
    )}
>
    <div class="relative">
        <div
            data-tlxk="cta-tab-panel"
            class="section-tab rounded-[calc(var(--radius)*4)] bg-neutral-950 px-6 pt-24 pb-12 text-center text-white sm:px-12 sm:pt-28 sm:pb-16 dark:bg-neutral-800"
        >
            <Heading
                as="h2"
                class="mx-auto mb-0 max-w-2xl text-[clamp(2rem,1.3rem+2.8vw,3.5rem)]/[1.08] text-balance text-current"
            >
                {title}
            </Heading>
            {#if description}
                <p
                    class="mx-auto mt-5 max-w-xl text-lg text-pretty text-white/75"
                >
                    {description}
                </p>
            {/if}
            <div class="mt-9 flex flex-wrap justify-center gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    {#if primary}
                        <Button href={primary.href} size="lg">
                            {primary.label}
                        </Button>
                    {/if}
                    {#if secondary}
                        <Button
                            href={secondary.href}
                            size="lg"
                            variant="outline"
                            class="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        </div>
        {#if tab}
            <p
                data-tlxk="cta-tab-label"
                class="absolute top-0 left-1/2 flex h-(--tab-h) w-(--tab-w) -translate-x-1/2 items-center justify-center gap-2 text-sm font-medium"
            >
                <span aria-hidden="true" class="size-2 rounded-full bg-primary"
                ></span>
                {tab}
            </p>
        {/if}
    </div>
</section>
