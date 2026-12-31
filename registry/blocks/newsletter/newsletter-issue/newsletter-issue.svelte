<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type NewsletterIssuePreview = {
        number: string;
        date: string;
        datetime?: string;
        title: string;
        items?: string[];
        href?: string;
    };

    export type NewsletterIssueProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        issue?: NewsletterIssuePreview | null;
        readLabel?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        error?: string;
        processing?: boolean;
        name?: string;
        label?: string;
        placeholder?: string;
        submitLabel?: string;
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import * as Field from '@/components/ui/field';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'The Weekend Table',
        title = 'Three recipes in your inbox every Friday',
        description = 'Dishes that work on a weeknight, a shopping list that fits on one screen and one trick from a cook we admire.',
        issue = {
            number: 'No. 87',
            date: 'Friday, December 5',
            datetime: '2026-12-05',
            title: 'Soups that taste better the next day',
            items: [
                'Smoky white bean soup with kale',
                'A ginger broth you can freeze',
                'Why you should salt the pot twice',
            ],
            href: '#',
        },
        readLabel = 'Read this issue',
        action = '#',
        method = 'post',
        onsubmit,
        error,
        processing = false,
        name = 'email',
        label = 'Email address',
        placeholder = 'you@example.com',
        submitLabel = 'Subscribe',
        note = '12,400 home cooks read it. Unsubscribe with one click.',
        class: className,
        ...restProps
    }: NewsletterIssueProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="newsletter-issue"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_29rem]">
        <div class="max-w-xl">
            {#if eyebrow}
                <p class="mb-3 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading id="{uid}-title" as="h2" class="mb-0 text-balance">
                {title}
            </Heading>
            {#if description}
                <p class="mt-4 text-pretty text-muted-foreground">
                    {description}
                </p>
            {/if}

            <form
                {action}
                {method}
                {onsubmit}
                class="mt-8 flex flex-col gap-3 sm:flex-row"
            >
                <Label for="{uid}-email" class="sr-only">{label}</Label>
                <Input
                    id="{uid}-email"
                    type="email"
                    {name}
                    {placeholder}
                    autocomplete="email"
                    required
                    aria-invalid={error ? 'true' : undefined}
                    aria-describedby={error ? `${uid}-error` : undefined}
                    class="sm:flex-1"
                />
                <Button type="submit" disabled={processing}>
                    {submitLabel}
                </Button>
            </form>
            <Field.Error
                id="{uid}-error"
                errors={error ? [{ message: error }] : undefined}
                class="mt-3"
            />
            {#if note}
                <p class="mt-4 text-muted-foreground">{note}</p>
            {/if}
        </div>

        {#if issue}
            <article
                data-tlxk="newsletter-issue-preview"
                aria-labelledby="{uid}-issue"
                class="view-progress relative isolate px-5 pb-4 [--view-progress-range:entry_60%_entry_calc(100%+3rem)] [clip-path:inset(-2rem_-2rem_0_-2rem)] before:absolute before:inset-x-0 before:bottom-0 before:-z-1 before:h-60 before:rounded-b-[calc(var(--radius)*2)] before:bg-[color-mix(in_oklab,var(--primary),black_30%)] before:[clip-path:polygon(0_33%,50%_0,100%_33%,100%_100%,0_100%)] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-1 after:h-40 after:rounded-b-[calc(var(--radius)*2)] after:bg-primary after:[clip-path:polygon(0_0,50%_48%,100%_0,100%_100%,0_100%)] sm:px-7"
            >
                <div
                    class="relative translate-y-[calc((1-var(--view-progress))*11rem)] rounded-[calc(var(--radius)*1.4)] border bg-card p-6 pb-44 text-card-foreground shadow-lg sm:p-8 sm:pb-44"
                >
                    <p
                        class="flex flex-wrap items-baseline justify-between gap-x-4 text-muted-foreground"
                    >
                        <span>{issue.number}</span>
                        <time datetime={issue.datetime}>{issue.date}</time>
                    </p>
                    <Heading
                        id="{uid}-issue"
                        as="h3"
                        class="mt-5 mb-0 text-2xl/snug"
                    >
                        {issue.title}
                    </Heading>
                    {#if issue.items?.length}
                        <ul role="list" class="mt-6 divide-y border-y">
                            {#each issue.items as item (item)}
                                <li class="py-3">{item}</li>
                            {/each}
                        </ul>
                    {/if}
                    {#if issue.href}
                        <a
                            href={issue.href}
                            class="mt-6 inline-flex font-medium text-primary underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-[inherit] hover:underline focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                        >
                            {readLabel}<span class="sr-only">
                                : {issue.title}
                            </span>
                        </a>
                    {/if}
                </div>
            </article>
        {/if}
    </div>
</section>
