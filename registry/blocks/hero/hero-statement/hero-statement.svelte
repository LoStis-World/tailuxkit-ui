<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };
    export type HeroMeta = { label: string; value: string };

    export type HeroStatementProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        meta?: HeroMeta[];
        link?: HeroLink | null;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'We make brands people remember',
        description = 'A design studio of twelve in Rotterdam. Identities, websites and packaging for companies that would rather be noticed than blend in.',
        meta = [
            { label: 'Founded', value: '2014' },
            { label: 'Clients', value: '140+' },
            { label: 'Based in', value: 'Rotterdam' },
        ],
        link = { label: 'See our work', href: '#' },
        media,
        class: className,
        ...restProps
    }: HeroStatementProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-statement"
    {...restProps}
    class={cn(
        'view-track overflow-x-clip px-4 pt-16 pb-16 sm:px-6 sm:pt-24 sm:pb-24',
        className,
    )}
>
    <div class="@container mx-auto max-w-[100rem]">
        <Heading
            as="h1"
            style="--chars: {Math.max(
                ...title.split(/\s+/).map((word) => word.length),
                1,
            )}"
            class="mb-0 font-heading text-[length:min(clamp(3rem,1rem+11.5vw,14rem),calc(100cqi/(var(--chars)*0.94)))] leading-[0.86] font-black tracking-[-0.04em] text-balance uppercase"
        >
            {title}
        </Heading>

        <div
            class="mt-12 grid gap-10 border-t border-foreground/20 pt-8 sm:mt-16 md:grid-cols-[1fr_auto] md:items-end"
        >
            <div class="grid gap-8 sm:grid-cols-[minmax(0,28rem)_1fr]">
                {#if description}
                    <p class="text-pretty text-muted-foreground">
                        {description}
                    </p>
                {/if}
                {#if meta.length}
                    <dl class="flex flex-wrap gap-x-12 gap-y-4">
                        {#each meta as item (item.label)}
                            <div class="flex flex-col-reverse">
                                <dt class="text-muted-foreground">
                                    {item.label}
                                </dt>
                                <dd
                                    class="font-heading text-3xl font-semibold tracking-tight"
                                >
                                    {item.value}
                                </dd>
                            </div>
                        {/each}
                    </dl>
                {/if}
            </div>

            {#if link}
                <a
                    href={link.href}
                    class="group inline-flex items-center gap-3 self-start font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 md:self-end"
                >
                    {link.label}
                    <span
                        aria-hidden="true"
                        class="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-45 motion-reduce:transition-none"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="size-5"
                        >
                            <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                    </span>
                </a>
            {/if}
        </div>

        {#if media}
            <div
                data-tlxk="hero-statement-media"
                class="mt-12 aspect-4/3 overflow-clip rounded-[calc(var(--radius)*3)] view-steps [--clip-from:inset(0_48%_36%_0_round_calc(var(--radius)*3))] [--clip-to:inset(0_0_0_0_round_calc(var(--radius)*3))] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:exit-crossing] [--view-from:0] [--view-steps:view-clip] [--view-to:0.4] sm:mt-16 sm:aspect-21/9 [&_img]:size-full [&_img]:object-cover [&_picture]:contents [&_video]:size-full [&_video]:object-cover"
            >
                {@render media()}
            </div>
        {/if}
    </div>
</section>
