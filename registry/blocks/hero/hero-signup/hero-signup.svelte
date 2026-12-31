<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroSignupPage = {
        path: string;
        value: number;
        change?: number;
    };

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
        reportTitle?: string;
        pages?: HeroSignupPage[];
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
        reportTitle = 'Clicks this week',
        pages = [
            { path: '/pricing', value: 4210, change: 12 },
            { path: '/guides/moving-house', value: 3380, change: 31 },
            { path: '/blog/first-apartment', value: 2140, change: 4 },
            { path: '/checklist', value: 1290, change: -18 },
            { path: '/about', value: 460, change: -6 },
        ],
        media,
        class: className,
        ...restProps
    }: HeroSignupProps = $props();

    const uid = $props.id();

    const top = $derived(Math.max(...pages.map(({ value }) => value), 1));
</script>

<section
    bind:this={ref}
    data-tlxk="hero-signup"
    {...restProps}
    class={cn(
        'view-track overflow-x-clip px-4 py-20 sm:px-6 sm:py-28',
        className,
    )}
>
    <div class="mx-auto flex max-w-5xl flex-col items-center text-center">
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h1" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 max-w-xl text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
        <form {action} {method} {onsubmit} class="mt-10 w-full max-w-xl">
            <Label for="{uid}-field" class="sr-only">{label}</Label>
            <InputGroup.Root class="rounded-full bg-card dark:bg-card">
                <InputGroup.Input
                    id="{uid}-field"
                    {type}
                    {name}
                    required
                    {placeholder}
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={error ? `${uid}-error` : undefined}
                />
                <InputGroup.Addon align="inline-end">
                    <InputGroup.Button
                        type="submit"
                        variant="default"
                        data-tlxk="hero-signup-submit"
                        disabled={processing}
                        class="rounded-full px-3"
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
            <p class="mt-4 text-sm text-muted-foreground">{note}</p>
        {/if}
    </div>

    <div class="mx-auto mt-16 max-w-6xl lg:mt-20">
        {#if media}
            <div
                class="overflow-clip rounded-[calc(var(--radius)*3)] border bg-card"
            >
                {@render media()}
            </div>
        {:else if pages.length}
            <div
                data-tlxk="hero-signup-report"
                aria-hidden="true"
                class="rounded-[calc(var(--radius)*3)] border bg-card p-5 text-card-foreground sm:p-10"
            >
                <p class="font-medium">{reportTitle}</p>
                <div class="mt-6 grid gap-5 sm:mt-8 sm:gap-3">
                    {#each pages as page, i (page.path)}
                        <div
                            data-first={i === 0 || undefined}
                            class="group/page grid grid-cols-[1fr_auto_3.5rem] items-center gap-x-4 gap-y-2 sm:grid-cols-[14rem_1fr_4rem_3.5rem]"
                        >
                            <span class="truncate font-medium">
                                {page.path}
                            </span>
                            <span
                                style:width="{(page.value / top) * 100}%"
                                style:--view-to={0.2 + i * 0.03}
                                class="order-last col-span-3 h-3 origin-left rounded-full bg-foreground/15 view-steps [--scale-from:0.12_1] [--scale-to:1_1] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:exit-crossing] [--view-from:0] [--view-steps:view-scale] group-data-first/page:bg-primary sm:order-none sm:col-span-1 sm:h-11 sm:rounded-[calc(var(--radius)*0.9)]"
                            ></span>
                            <span class="text-end tabular-nums">
                                {page.value.toLocaleString('en-US')}
                            </span>
                            <span
                                class="text-end text-sm text-muted-foreground tabular-nums"
                            >
                                {#if page.change}
                                    {page.change > 0 ? '↑' : '↓'}
                                    {Math.abs(page.change)}%
                                {/if}
                            </span>
                        </div>
                    {/each}
                </div>
            </div>
        {/if}
    </div>
</section>
