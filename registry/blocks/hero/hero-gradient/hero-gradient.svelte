<script lang="ts" module>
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
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Research lab',
        title = 'Measuring how cities breathe',
        description = 'We build sensors and open data tools that show air quality street by street, so planners can act where it matters.',
        primary = { label: 'Read our findings', href: '#' },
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
        class="relative isolate flex min-h-[min(46rem,85svh)] flex-col justify-between overflow-clip rounded-[2rem] bg-card p-6 text-card-foreground sm:p-10 lg:p-14"
    >
        <div
            aria-hidden="true"
            class="absolute inset-0 -z-1 bg-[radial-gradient(55%_60%_at_85%_15%,color-mix(in_oklab,var(--primary)_55%,transparent),transparent_70%),radial-gradient(50%_55%_at_15%_95%,color-mix(in_oklab,oklch(from_var(--primary)_l_c_calc(h+70))_45%,transparent),transparent_70%),radial-gradient(40%_45%_at_70%_85%,color-mix(in_oklab,oklch(from_var(--primary)_calc(l+0.15)_c_calc(h-50))_40%,transparent),transparent_70%)] blur-2xl"
        ></div>

        <div>
            {#if eyebrow}
                <p class="mb-6 text-sm font-medium text-muted-foreground">
                    {eyebrow}
                </p>
            {/if}
            <Heading
                as="h1"
                class="mb-0 max-w-[16ch] text-[clamp(2.75rem,1.4rem+5vw,6rem)] leading-[0.95] font-light tracking-[-0.035em]"
            >
                {title}
            </Heading>
        </div>

        <div
            class="mt-16 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
            {#if description}
                <p
                    class="max-w-md rounded-2xl bg-card/60 p-4 text-pretty backdrop-blur-md sm:text-lg"
                >
                    {description}
                </p>
            {/if}
            <a
                href={primary.href}
                class="inline-flex h-12 shrink-0 items-center gap-2 self-start rounded-full bg-foreground px-6 text-sm font-medium text-background transition-opacity outline-none hover:opacity-90 focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:self-auto"
            >
                {primary.label}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="size-4"
                >
                    <path d="M7 17 17 7M8 7h9v9" />
                </svg>
            </a>
        </div>
    </div>
</section>
