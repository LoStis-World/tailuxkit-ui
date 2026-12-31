<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroPhoneProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        start?: string;
        end?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        curve?: boolean;
        actions?: Snippet;
        screen?: Snippet;
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';
    import { PhoneMockup } from '@/components/phone-mockup';

    let {
        ref = $bindable(null),
        eyebrow = 'Notes on your phone',
        start = 'Notes',
        end = 'to go',
        description = 'YourProject opens in under a second, works offline and syncs the moment you are back online.',
        primary = { label: 'Get the app', href: '#' },
        secondary = { label: 'Log in', href: '#' },
        curve = true,
        actions,
        screen,
        effect = 'none',
        class: className,
        ...restProps
    }: HeroPhoneProps = $props();

    const notes = [
        { title: 'Stand-up', lines: 2 },
        { title: 'Launch plan', lines: 3 },
        { title: 'Groceries', lines: 1 },
        { title: 'Book ideas', lines: 2 },
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="hero-phone"
    {...restProps}
    class={cn(
        'relative isolate overflow-clip px-4 py-16 sm:px-6 sm:py-20',
        className,
    )}
>
    <div class="mx-auto flex max-w-7xl flex-col items-center">
        {#if eyebrow}
            <p class="mb-8 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}

        <div class="relative grid w-full place-items-center lg:min-h-[38rem]">
            {#if curve}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 1440 400"
                    preserveAspectRatio="none"
                    fill="none"
                    class="absolute top-1/2 left-1/2 h-64 w-screen -translate-1/2 text-primary transition-[clip-path] delay-200 duration-1600 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0)] motion-reduce:transition-none lg:h-full starting:[clip-path:inset(0_100%_0_0)]"
                >
                    <path
                        d="M-20 300 C 260 300, 420 60, 720 120 S 1180 380, 1460 90"
                        stroke="currentColor"
                        stroke-width="3"
                        vector-effect="non-scaling-stroke"
                    />
                </svg>
            {/if}
            <Heading
                as="h1"
                display
                class="relative z-10 mb-0 flex w-full flex-col items-center text-[clamp(3.5rem,0.5rem+7vw,9rem)]/[0.9] tracking-[-0.05em] uppercase lg:flex-row lg:justify-between"
            >
                <span>{start}</span>
                <span>{end}</span>
            </Heading>

            <PhoneMockup
                cutout="island"
                class="mt-10 h-[30rem] w-60 lg:absolute lg:mt-0 lg:h-[34rem] lg:w-64 lg:-rotate-3 dark:*:bg-neutral-600"
            >
                {#if screen}
                    {@render screen()}
                {:else}
                    <div
                        aria-hidden="true"
                        class="flex flex-1 flex-col gap-3 px-4 pt-3 pb-6"
                    >
                        <p class="font-semibold">Notes</p>
                        <div
                            class="rounded-full bg-muted px-3 py-1.5 text-xs text-muted-foreground"
                        >
                            Search
                        </div>
                        {#each notes as note, i (note.title)}
                            <div
                                class={cn(
                                    'flex flex-col gap-1.5 rounded-xl border p-3',
                                    i === 1 && 'border-primary bg-primary/10',
                                )}
                            >
                                <p class="text-xs font-semibold">
                                    {note.title}
                                </p>
                                {#each { length: note.lines }, line (line)}
                                    <span
                                        class="h-1.5 rounded-full bg-muted"
                                        style:width="{90 - line * 22}%"
                                    ></span>
                                {/each}
                            </div>
                        {/each}
                    </div>
                {/if}
            </PhoneMockup>
        </div>

        <div
            class="mt-10 flex w-full flex-col items-center gap-6 text-center lg:mt-16 lg:flex-row lg:items-end lg:justify-between lg:text-start"
        >
            {#if description}
                <p class="max-w-sm text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}
            <div class="flex flex-wrap justify-center gap-3">
                {#if actions}
                    {@render actions()}
                {:else}
                    {#if secondary}
                        <Button
                            size="lg"
                            href={secondary.href}
                            variant="outline"
                        >
                            {secondary.label}
                        </Button>
                    {/if}
                    <ActionButton size="lg" href={primary.href} {effect}>
                        {primary.label}
                    </ActionButton>
                {/if}
            </div>
        </div>
    </div>
</section>
