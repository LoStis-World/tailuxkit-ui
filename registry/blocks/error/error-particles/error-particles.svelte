<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorParticlesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        status?: number | string;
        title?: string;
        description?: string;
        primary?: ErrorLink;
        secondary?: ErrorLink | null;
        actions?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { ParticleText } from '@/components/particle-text';

    let {
        ref = $bindable(null),
        status = 404,
        title = 'This page fell apart',
        description = 'Whatever lived at this address is gone. Move the pointer through the numbers, then head back to the start.',
        primary = { label: 'Back to home', href: '/' },
        secondary = { label: 'Contact support', href: '#' },
        actions,
        class: className,
        ...restProps
    }: ErrorParticlesProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-particles"
    {...restProps}
    class={cn(
        'overflow-x-clip px-4 py-20 text-center sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="@container mx-auto max-w-5xl">
        {#if status}
            <p
                aria-hidden="true"
                class="cursor-default font-heading text-[min(34cqi,16rem)] leading-none font-bold tracking-tighter tabular-nums"
            >
                <ParticleText text={String(status)} />
            </p>
        {/if}

        <Heading
            as="h1"
            display
            class="mt-8 mb-0 text-[clamp(2rem,1.6rem+2vw,3.25rem)]/[1.05] text-balance"
        >
            {title}
        </Heading>

        {#if description}
            <p
                class="mx-auto mt-5 max-w-lg text-lg text-pretty text-muted-foreground"
            >
                {description}
            </p>
        {/if}

        <div class="mt-10 flex flex-wrap justify-center gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <Button href={primary.href} size="lg">{primary.label}</Button>
                {#if secondary}
                    <Button href={secondary.href} size="lg" variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>
</section>
