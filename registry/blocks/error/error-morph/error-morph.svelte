<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorMorphProps = WithElementRef<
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
    import { Tween, prefersReducedMotion } from 'svelte/motion';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { DotMorph } from '@/components/dot-morph';

    let {
        ref = $bindable(null),
        status = 404,
        title = 'Lost? The way home is one click away',
        description = 'The page you asked for does not exist or has moved. Point at the button and the numbers show you where it goes.',
        primary = { label: 'Back to home', href: '/' },
        secondary = { label: 'Contact support', href: '#' },
        actions,
        class: className,
        ...restProps
    }: ErrorMorphProps = $props();

    const home = new Tween(0, { duration: 900 });

    function toward(target: number) {
        home.set(target, {
            duration: prefersReducedMotion.current ? 0 : 900,
        });
    }
</script>

<section
    bind:this={ref}
    data-tlxk="error-morph"
    {...restProps}
    class={cn('px-4 py-20 text-center sm:px-6 sm:py-28', className)}
>
    <div class="mx-auto max-w-3xl">
        {#if status}
            <DotMorph
                aria-hidden="true"
                shapes={[
                    String(status),
                    {
                        path: 'M12 2.5 1.5 11.5H4.5V21.5H10V15h4v6.5h5.5V11.5h3z',
                    },
                ]}
                progress={home.current}
                count={900}
                class="mx-auto max-w-xl text-primary"
            />
        {/if}

        <Heading
            as="h1"
            display
            class="mt-6 mb-0 text-[clamp(2rem,1.6rem+2vw,3.25rem)]/[1.05] text-balance"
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
                <Button
                    href={primary.href}
                    size="lg"
                    onpointerenter={() => toward(1)}
                    onpointerleave={() => toward(0)}
                    onfocus={() => toward(1)}
                    onblur={() => toward(0)}
                >
                    {primary.label}
                </Button>
                {#if secondary}
                    <Button href={secondary.href} size="lg" variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>
</section>
