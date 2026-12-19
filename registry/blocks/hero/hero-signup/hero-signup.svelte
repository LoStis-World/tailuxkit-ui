<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroSignupProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        error?: string;
        processing?: boolean;
        name?: string;
        type?: 'email' | 'url' | 'text';
        label?: string;
        placeholder?: string;
        submitLabel?: string;
        note?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import * as Field from '@/components/ui/field';
    import * as InputGroup from '@/components/ui/input-group';
    import { Label } from '@/components/ui/label';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'New: weekly reports',
        title = 'See which pages bring the traffic',
        description = 'Paste your domain and get a first report in two minutes. Rankings, clicks and the pages that are losing ground.',
        action = '#',
        method = 'get',
        onsubmit,
        error,
        processing = false,
        name = 'domain',
        type = 'text',
        label = 'Your domain',
        placeholder = 'example.com',
        submitLabel = 'Try it free',
        note = 'No card needed · 14-day trial',
        media,
        class: className,
        ...restProps
    }: HeroSignupProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-signup"
    {...restProps}
    class={cn(
        'relative isolate overflow-clip px-4 pt-20 sm:px-6 sm:pt-28',
        className,
    )}
>
    <div
        aria-hidden="true"
        class="absolute inset-x-0 top-0 -z-1 h-[36rem] bg-[radial-gradient(50%_60%_at_50%_0%,color-mix(in_oklab,var(--primary)_18%,transparent),transparent)]"
    ></div>

    <div class="mx-auto flex max-w-3xl flex-col items-center text-center">
        {#if eyebrow}
            <p
                class="mb-6 rounded-full border bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur"
            >
                {eyebrow}
            </p>
        {/if}
        <Heading as="h1" display class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-6 max-w-xl text-lg text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <form {action} {method} {onsubmit} class="mt-10 w-full max-w-md">
            <Label for="{uid}-field" class="sr-only">{label}</Label>
            <InputGroup.Root
                class="h-12 rounded-full bg-background shadow-sm dark:bg-background"
            >
                <InputGroup.Input
                    id="{uid}-field"
                    {type}
                    {name}
                    required
                    {placeholder}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={error ? `${uid}-error` : undefined}
                    class="h-full px-5 text-sm md:text-sm"
                />
                <InputGroup.Addon align="inline-end">
                    <InputGroup.Button
                        type="submit"
                        variant="default"
                        size="sm"
                        disabled={processing}
                        class="h-10 rounded-full px-5"
                    >
                        {submitLabel}
                    </InputGroup.Button>
                </InputGroup.Addon>
            </InputGroup.Root>
        </form>
        <Field.Error
            id="{uid}-error"
            errors={error ? [{ message: error }] : undefined}
            class="mt-3"
        />
        {#if note}
            <p class="mt-3 text-xs text-muted-foreground">{note}</p>
        {/if}
    </div>

    <div class="relative mx-auto mt-16 max-w-5xl">
        <div
            aria-hidden="true"
            class="absolute inset-x-[-20%] top-0 -z-1 h-40 -translate-y-1/2 rounded-[50%] bg-primary/40 blur-3xl"
        ></div>
        <div
            aria-hidden="true"
            class="absolute inset-x-[10%] top-0 h-px bg-linear-to-r from-transparent via-primary to-transparent"
        ></div>
        <div
            class="overflow-clip rounded-t-2xl border border-b-0 bg-card shadow-2xl [mask-image:linear-gradient(to_bottom,#000_65%,transparent)]"
        >
            {#if media}
                {@render media()}
            {:else}
                <div
                    aria-hidden="true"
                    class="grid grid-cols-[10rem_1fr] text-card-foreground"
                >
                    <div class="flex flex-col gap-3 border-r p-4">
                        <div class="flex gap-1.5 pb-2">
                            <span class="size-2.5 rounded-full bg-foreground/15"
                            ></span>
                            <span class="size-2.5 rounded-full bg-foreground/15"
                            ></span>
                            <span class="size-2.5 rounded-full bg-foreground/15"
                            ></span>
                        </div>
                        {#each [70, 55, 80, 45, 60] as width (width)}
                            <span
                                class="h-2 rounded-full bg-foreground/10"
                                style:width="{width}%"
                            ></span>
                        {/each}
                    </div>
                    <div class="p-6">
                        <div class="grid grid-cols-3 gap-4">
                            {#each ['Clicks', 'Position', 'Pages'] as stat (stat)}
                                <div class="rounded-xl border p-4">
                                    <p class="text-xs text-muted-foreground">
                                        {stat}
                                    </p>
                                    <div
                                        class="mt-3 h-4 w-2/3 rounded-full bg-foreground/15"
                                    ></div>
                                </div>
                            {/each}
                        </div>
                        <svg
                            viewBox="0 0 400 120"
                            class="mt-6 h-40 w-full"
                            preserveAspectRatio="none"
                        >
                            <path
                                d="M0 100 C40 90 60 60 100 70 S170 40 210 50 290 20 330 30 380 10 400 5 V120 H0Z"
                                class="fill-primary/15"
                            />
                            <path
                                d="M0 100 C40 90 60 60 100 70 S170 40 210 50 290 20 330 30 380 10 400 5"
                                fill="none"
                                class="stroke-primary"
                                stroke-width="2"
                                vector-effect="non-scaling-stroke"
                            />
                        </svg>
                    </div>
                </div>
            {/if}
        </div>
    </div>
</section>
