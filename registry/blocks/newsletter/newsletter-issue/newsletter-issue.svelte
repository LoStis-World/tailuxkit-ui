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
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="grid items-center gap-12 lg:grid-cols-[1fr_26rem]">
        <div class="max-w-xl">
            {#if eyebrow}
                <p class="mb-3 text-sm font-medium text-primary">{eyebrow}</p>
            {/if}
            <Heading
                id="{uid}-title"
                as="h2"
                class="mb-0 text-[clamp(1.75rem,1.4rem+1.5vw,2.75rem)]/[1.1] text-balance"
            >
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
                    class="h-10 sm:flex-1"
                />
                <Button
                    type="submit"
                    size="lg"
                    disabled={processing}
                    class="h-10"
                >
                    {submitLabel}
                </Button>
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

        {#if issue}
            <article
                data-tlxk="newsletter-issue-preview"
                aria-labelledby="{uid}-issue"
                class="relative rounded-[calc(var(--radius)*3)] border bg-card p-6 text-card-foreground shadow-sm sm:p-8"
            >
                <p
                    class="flex items-center justify-between gap-4 text-xs font-medium text-muted-foreground uppercase"
                >
                    <span>{issue.number}</span>
                    <time datetime={issue.datetime}>{issue.date}</time>
                </p>
                <Heading
                    id="{uid}-issue"
                    as="h3"
                    class="mt-4 mb-0 text-xl/snug text-balance"
                >
                    {issue.title}
                </Heading>
                {#if issue.items?.length}
                    <ul class="mt-5 flex flex-col gap-3 border-t pt-5 text-sm">
                        {#each issue.items as item (item)}
                            <li class="flex gap-3">
                                <span
                                    aria-hidden="true"
                                    class="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                                ></span>
                                {item}
                            </li>
                        {/each}
                    </ul>
                {/if}
                {#if issue.href}
                    <a
                        href={issue.href}
                        class="mt-6 inline-flex rounded-sm text-sm font-medium text-primary underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-[inherit] hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {readLabel}<span class="sr-only">: {issue.title}</span>
                    </a>
                {/if}
            </article>
        {/if}
    </div>
</section>
