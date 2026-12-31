<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroWordmarkProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        actions?: Snippet;
        media?: Snippet;
        ticker?: string[];
        tickerLabel?: string;
        pauseLabel?: string;
        duration?: string;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { Marquee } from '@/components/marquee';

    let {
        ref = $bindable(null),
        eyebrow = 'Design studio, Lisbon',
        title = 'Northfold',
        description = 'Brand identities, packaging and websites for companies that make physical things. Small team, long relationships.',
        primary = { label: 'See our work', href: '#' },
        secondary = { label: 'Start a project', href: '#' },
        actions,
        media,
        ticker = [
            'Brand identity',
            'Packaging',
            'Websites',
            'Type design',
            'Art direction',
            'Signage',
        ],
        tickerLabel = 'What we do',
        pauseLabel = 'Pause the list',
        duration = '45s',
        effect = 'none',
        class: className,
        ...restProps
    }: HeroWordmarkProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-wordmark"
    {...restProps}
    class={cn('group/hero overflow-x-clip pt-16 sm:pt-24', className)}
>
    <div class="@container mx-auto max-w-7xl px-4 sm:px-6">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}

        <Heading
            as="h1"
            style="--chars: {Math.max(title.length, 4)}"
            class="mb-0 text-[length:min(calc(100cqi/(var(--chars)*var(--fit,var(--kit-fit,0.47)))),18rem)] leading-[0.85] font-bold tracking-tighter whitespace-nowrap [text-fit:grow] supports-[text-fit:grow]:[--fit:0.72]"
        >
            {title}
        </Heading>

        {#if media}
            <div
                data-tlxk="hero-wordmark-media"
                class="relative -mt-[clamp(0.75rem,3.5cqi,4rem)] aspect-video overflow-clip rounded-[calc(var(--radius)*3)] bg-[oklch(0.4_0_0)] sm:aspect-21/9 [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
            >
                {@render media()}
            </div>
        {/if}

        <div
            class="mt-10 grid gap-8 border-t pt-8 md:grid-cols-[1fr_auto] md:items-end"
        >
            {#if description}
                <p class="max-w-xl text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}

            <div class="flex flex-wrap gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    <ActionButton size="lg" href={primary.href} {effect}>
                        {primary.label}
                    </ActionButton>
                    {#if secondary}
                        <Button
                            size="lg"
                            href={secondary.href}
                            variant="outline"
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                {/if}
            </div>
        </div>
    </div>

    {#if ticker.length}
        <div
            class="mt-16 flex items-center gap-3 border-y py-4 pr-4 sm:mt-24 sm:pr-6"
        >
            <p class="sr-only">{tickerLabel}</p>
            <Marquee
                {duration}
                gap="3rem"
                class="mask-[linear-gradient(to_right,transparent,#000_5%,#000_95%,transparent)] motion-reduce:overflow-x-auto group-has-[[data-hero-pause]:checked]/hero:*:paused"
            >
                {#each ticker as item, i (i)}
                    <span
                        class="flex flex-auto shrink-0 items-center gap-12 text-xl font-medium whitespace-nowrap sm:text-2xl"
                    >
                        {item}
                        <span
                            aria-hidden="true"
                            class="flex flex-1 justify-center before:size-2.5 before:rounded-full before:bg-primary"
                        ></span>
                    </span>
                {/each}
            </Marquee>
            <label
                class="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border text-muted-foreground transition-colors hover:text-foreground has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 motion-reduce:hidden"
            >
                <input type="checkbox" class="sr-only" data-hero-pause />
                <span class="sr-only">{pauseLabel}</span>
                <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    class="size-3 fill-current group-has-[[data-hero-pause]:checked]/hero:hidden"
                >
                    <rect x="3.5" y="3" width="3" height="10" rx="0.75" />
                    <rect x="9.5" y="3" width="3" height="10" rx="0.75" />
                </svg>
                <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    class="hidden size-3 fill-current group-has-[[data-hero-pause]:checked]/hero:block"
                >
                    <path
                        d="M5 3.2v9.6a.6.6 0 0 0 .9.5l7.6-4.8a.6.6 0 0 0 0-1L5.9 2.7a.6.6 0 0 0-.9.5Z"
                    />
                </svg>
            </label>
        </div>
    {/if}
</section>
