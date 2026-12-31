<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type {
        ActionButtonEffect,
        ActionLink,
    } from '@/components/action-button';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaLampProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        lit?: boolean;
        title?: string;
        litTitle?: string;
        description?: string;
        cordLabel?: string;
        link?: ActionLink | null;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { PullCord } from '@/components/pull-cord';

    let {
        ref = $bindable(null),
        lit = $bindable(false),
        title = 'Still in the dark about your energy bill?',
        litTitle = 'There. Now you can read the small print.',
        description = 'Send us your last bill. We tell you in plain words what you pay for, and what you could drop.',
        cordLabel = 'Light',
        link = { label: 'Send us your bill', href: '#' },
        effect = 'none',
        class: className,
        ...restProps
    }: CtaLampProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-lamp"
    data-lit={lit || undefined}
    {...restProps}
    class={cn('group mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="relative isolate flex flex-col items-center overflow-clip rounded-[calc(var(--radius)*3)] bg-[oklch(0.2_0.02_70)] px-6 pb-16 text-center text-[oklch(0.95_0.02_90)] group-data-lit:bg-[oklch(0.92_0.09_92)] group-data-lit:text-[oklch(0.22_0.03_70)] before:absolute before:inset-0 before:-z-1 before:bg-[radial-gradient(60%_80%_at_50%_10rem,oklch(0.99_0.05_95),transparent)] before:opacity-0 group-data-lit:before:opacity-100 motion-safe:transition-colors motion-safe:duration-900 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:before:transition-opacity motion-safe:before:duration-900 motion-safe:before:ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-12 sm:pb-24"
    >
        <div
            class="relative mb-10 flex h-60 w-44 flex-col items-center before:h-20 before:w-0.5 before:bg-current after:h-20 after:w-full after:bg-[oklch(0.62_0.19_35)] after:[clip-path:polygon(32%_0,68%_0,100%_100%,0_100%)]"
        >
            <PullCord
                bind:checked={lit}
                aria-label={cordLabel}
                class="absolute top-40 start-24 h-20 text-current after:border-current/60 after:bg-current/25"
            />
        </div>
        <Heading
            display
            as="h2"
            class="mb-0 grid max-w-4xl text-balance text-current *:col-start-1 *:row-start-1"
        >
            <span
                class="group-not-data-lit:delay-150 group-data-lit:invisible group-data-lit:opacity-0 motion-safe:transition-[opacity,visibility] motion-safe:duration-300"
            >
                {title}
            </span>
            <span
                class="invisible opacity-0 group-data-lit:visible group-data-lit:opacity-100 group-data-lit:delay-150 motion-safe:transition-[opacity,visibility] motion-safe:duration-300"
            >
                {litTitle}
            </span>
        </Heading>
        {#if description}
            <p class="mt-6 max-w-lg text-pretty">{description}</p>
        {/if}
        {#if link}
            <ActionButton
                size="lg"
                href={link.href}
                variant={link.variant}
                effect={link.effect ?? effect}
                class={cn(
                    'mt-9 rounded-full font-semibold focus-visible:ring-current/50',
                    !link.variant &&
                        'bg-[oklch(0.95_0.02_90)] text-[oklch(0.22_0.03_70)] group-data-lit:bg-[oklch(0.22_0.03_70)] group-data-lit:text-[oklch(0.95_0.02_90)] [--action-fill-text:oklch(0.97_0.02_90)] [--action-fill:oklch(0.5_0.16_35)] hover:bg-[oklch(0.88_0.03_90)] group-data-lit:hover:bg-[oklch(0.32_0.03_70)]',
                )}
            >
                {link.label}
            </ActionButton>
        {/if}
    </div>
</section>
