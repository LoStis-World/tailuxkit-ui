<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ErrorLink = { label: string; href: string };

    export type ErrorWordmarkProps = WithElementRef<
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

    let {
        ref = $bindable(null),
        status = 404,
        title = 'Nothing lives at this address',
        description = 'The page may have moved, or the link has a typo. Start again from the home page or tell us what you were looking for.',
        primary = { label: 'Back to home', href: '/' },
        secondary = { label: 'Contact support', href: '#' },
        actions,
        class: className,
        ...restProps
    }: ErrorWordmarkProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="error-wordmark"
    {...restProps}
    class={cn('overflow-x-clip py-16 sm:py-24', className)}
>
    <div class="@container mx-auto max-w-7xl px-4 sm:px-6">
        <p
            aria-hidden="true"
            style="--chars: {Math.max(String(status).length, 3)}"
            class="text-[length:min(calc(100cqi/(var(--chars)*0.62)),48rem)] leading-[0.8] font-bold tracking-tighter text-primary tabular-nums select-none cursor-default"
        >
            {status}
        </p>

        <div
            class="mt-10 grid gap-8 border-t pt-8 md:grid-cols-[1fr_auto] md:items-end"
        >
            <div>
                <Heading
                    as="h1"
                    class="mb-0 text-[clamp(1.75rem,1.5rem+1.25vw,2.5rem)]/[1.1]"
                >
                    {title}
                </Heading>
                {#if description}
                    <p
                        class="mt-4 max-w-xl text-lg text-pretty text-muted-foreground"
                    >
                        {description}
                    </p>
                {/if}
            </div>

            <div class="flex flex-wrap gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    <Button href={primary.href} size="lg">
                        {primary.label}
                    </Button>
                    {#if secondary}
                        <Button
                            href={secondary.href}
                            size="lg"
                            variant="outline"
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        </div>
    </div>
</section>
