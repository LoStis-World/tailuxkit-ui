<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroGradientProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Research lab',
        title = 'Measuring how cities breathe',
        description = 'We build sensors and open data tools that show air quality street by street, so planners can act where it matters.',
        primary = { label: 'Read our findings', href: '#' },
        effect = 'none',
        class: className,
        ...restProps
    }: HeroGradientProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-gradient"
    {...restProps}
    class={cn('px-3 pt-3 sm:px-4 sm:pt-4', className)}
>
    <div
        class="relative isolate flex min-h-[min(46rem,85svh)] flex-col justify-between overflow-clip rounded-[calc(var(--radius)*3)] bg-card p-6 text-card-foreground before:absolute before:inset-0 before:-z-1 before:bg-[radial-gradient(55%_60%_at_85%_15%,color-mix(in_oklab,var(--primary)_55%,transparent),transparent_70%),radial-gradient(50%_55%_at_15%_95%,color-mix(in_oklab,oklch(from_var(--primary)_l_c_calc(h+70))_45%,transparent),transparent_70%),radial-gradient(40%_45%_at_70%_85%,color-mix(in_oklab,oklch(from_var(--primary)_calc(l+0.15)_c_calc(h-50))_40%,transparent),transparent_70%)] before:blur-2xl sm:p-10 lg:p-14"
    >
        <div>
            {#if eyebrow}
                <p class="mb-5 text-sm font-medium text-muted-foreground">
                    {eyebrow}
                </p>
            {/if}
            <Heading display as="h1" class="mb-0 max-w-[16ch] font-light">
                {title}
            </Heading>
        </div>

        <div
            class="mt-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
            {#if description}
                <p class="max-w-md text-pretty">
                    {description}
                </p>
            {/if}
            <ActionButton
                size="lg"
                href={primary.href}
                {effect}
                class="shrink-0 self-start sm:self-auto"
            >
                {primary.label}{#if effect === 'none'}<svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                        class="-me-[0.29rem] size-4"
                    >
                        <path d="M7 17 17 7M8 7h9v9" />
                    </svg>{/if}
            </ActionButton>
        </div>
    </div>
</section>
