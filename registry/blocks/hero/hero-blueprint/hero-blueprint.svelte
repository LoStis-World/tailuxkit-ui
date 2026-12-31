<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroBlueprintGuides = { cap: string; base: string };

    export type HeroBlueprintSpec = { label: string; value: string };

    export type HeroBlueprintProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        word?: string;
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        actions?: Snippet;
        guides?: HeroBlueprintGuides | null;
        specs?: HeroBlueprintSpec[];
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        word = 'Plumb',
        eyebrow = 'Measuring app for building sites',
        title = 'Check the wall before you close it',
        description = 'Plumb compares your site plan with the numbers from your laser measure and marks every wall that is off by more than you allow.',
        primary = { label: 'Check a plan', href: '#' },
        secondary = { label: 'See a site report', href: '#' },
        actions,
        guides = { cap: 'Cap line', base: 'Baseline' },
        specs = [
            { label: 'Plans', value: 'DWG, DXF and PDF' },
            { label: 'Tolerance', value: 'Set per room' },
            { label: 'On site', value: 'Works offline' },
        ],
        effect = 'none',
        class: className,
        ...restProps
    }: HeroBlueprintProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-blueprint"
    {...restProps}
    class={cn(
        'relative isolate overflow-clip py-10 [--frame:min(100%-2rem,77rem)] [--line:color-mix(in_oklab,var(--foreground)_16%,transparent)] before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-(--frame) before:origin-top before:-translate-x-1/2 before:border-r before:border-(--line) before:bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px)] before:bg-size-[25%_100%] before:transition-[scale] before:duration-1000 before:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:before:transition-none sm:py-14 sm:[--frame:min(100%-3rem,77rem)] lg:before:bg-size-[calc(100%/12)_100%] starting:before:scale-y-0',
        className,
    )}
>
    <div class="@container mx-auto w-(--frame)">
        {#if eyebrow}
            <p
                class="flex items-center gap-3 bg-background text-sm font-medium before:size-2 before:shrink-0 before:bg-primary after:h-4 after:flex-1 after:bg-[repeating-linear-gradient(-45deg,var(--line)_0_1px,transparent_1px_5px)]"
            >
                {eyebrow}
            </p>
        {/if}

        <div
            style="--chars: {Math.max(
                word.length + word.replace(/[^mw]/gi, '').length * 0.4,
                4,
            )}"
            class="mt-20 [--size:min(calc(100cqi/(var(--chars)*var(--fit,calc(var(--kit-fit,0.47)*1.42)))),24rem)] sm:mt-28"
        >
            <div class="relative">
                <svg
                    aria-hidden="true"
                    viewBox="0 0 200 200"
                    fill="none"
                    class="absolute top-1/2 right-0 -z-10 h-[calc(var(--size)*1.35)] -translate-y-1/2 stroke-(--line) stroke-[1.2px] lg:stroke-[0.5px] *:transition-[stroke-dashoffset] *:delay-300 *:duration-1500 *:ease-[cubic-bezier(0.22,1,0.36,1)] *:[stroke-dasharray:1] motion-reduce:*:transition-none starting:*:[stroke-dashoffset:1]"
                >
                    <circle cx="100" cy="100" r="99" pathLength="1" />
                    <circle cx="100" cy="100" r="51" pathLength="1" />
                    <path d="M30 30 170 170" pathLength="1" />
                    <path d="M170 30 30 170" pathLength="1" />
                </svg>
                <p
                    class="-ml-[0.04em] font-heading text-[length:var(--size)] leading-[0.72] font-bold tracking-tighter whitespace-nowrap uppercase [text-box:trim-both_cap_alphabetic] before:absolute before:top-0 before:left-1/2 before:h-px before:w-screen before:origin-left before:-translate-x-1/2 before:bg-foreground/40 before:transition-[scale] before:duration-1000 before:ease-[cubic-bezier(0.22,1,0.36,1)] after:absolute after:bottom-0 after:left-1/2 after:h-px after:w-screen after:origin-right after:-translate-x-1/2 after:bg-foreground/40 after:transition-[scale] after:delay-150 after:duration-1000 after:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:before:transition-none motion-reduce:after:transition-none starting:before:scale-x-0 starting:after:scale-x-0"
                >
                    {word}
                </p>
                {#if guides}
                    <span
                        aria-hidden="true"
                        class="absolute right-0 bottom-full mb-2 bg-background text-sm text-muted-foreground"
                    >
                        {guides.cap}
                    </span>
                    <span
                        aria-hidden="true"
                        class="absolute top-full left-0 mt-2 bg-background text-sm text-muted-foreground max-lg:hidden"
                    >
                        {guides.base}
                    </span>
                {/if}
            </div>

            <div class="grid gap-10 lg:grid-cols-12 lg:gap-0">
                <div
                    class="relative bg-primary text-primary-foreground [clip-path:polygon(0_0,100%_0,100%_calc(100%-2.5rem),calc(100%-2.5rem)_100%,0_100%)] lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:mt-[calc(var(--size)*-0.06)]"
                >
                    <div class="p-6 sm:p-10">
                        <Heading
                            as="h1"
                            class="mb-0 border-t-4 border-current pt-6 text-balance text-current"
                        >
                            {title}
                        </Heading>
                        {#if description}
                            <p class="mt-4 max-w-md text-pretty">
                                {description}
                            </p>
                        {/if}
                    </div>
                    <div
                        class="m-0.5 flex flex-wrap gap-3 bg-card p-6 pr-12 text-card-foreground [clip-path:polygon(0_0,100%_0,100%_calc(100%-2.5rem),calc(100%-2.5rem)_100%,0_100%)] sm:px-10"
                    >
                        {#if actions}
                            {@render actions()}
                        {:else}
                            <ActionButton
                                size="lg"
                                href={primary.href}
                                {effect}
                            >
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

                {#if specs.length > 0}
                    <dl
                        class="self-end bg-background lg:col-span-5 lg:row-start-1 lg:mt-20"
                    >
                        {#each specs as spec, i (i)}
                            <div
                                class="flex justify-between gap-6 border-t border-(--line) py-3 last:border-b"
                            >
                                <dt class="text-muted-foreground">
                                    {spec.label}
                                </dt>
                                <dd class="text-right font-medium">
                                    {spec.value}
                                </dd>
                            </div>
                        {/each}
                    </dl>
                {/if}
            </div>
        </div>
    </div>
</section>
