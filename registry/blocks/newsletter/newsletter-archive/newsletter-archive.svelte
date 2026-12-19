<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type NewsletterArchiveIssue = {
        number: string;
        title: string;
        date: string;
        datetime?: string;
        href: string;
    };

    export type NewsletterArchiveProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        issues?: NewsletterArchiveIssue[];
        archiveLabel?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        error?: string;
        processing?: boolean;
        name?: string;
        label?: string;
        placeholder?: string;
        submitLabel?: string;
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
        title = 'The Weekend Table',
        description = 'A recipe letter for people who cook after work. Every Friday since 2025, read the past issues below.',
        issues = [
            {
                number: '87',
                title: 'Soups that taste better the next day',
                date: 'Dec 5',
                datetime: '2026-12-05',
                href: '#',
            },
            {
                number: '86',
                title: 'One tray, three dinners',
                date: 'Nov 28',
                datetime: '2026-11-28',
                href: '#',
            },
            {
                number: '85',
                title: 'The pantry list we keep coming back to',
                date: 'Nov 21',
                datetime: '2026-11-21',
                href: '#',
            },
            {
                number: '84',
                title: 'Noodles in fifteen minutes',
                date: 'Nov 14',
                datetime: '2026-11-14',
                href: '#',
            },
        ],
        archiveLabel = 'Past issues',
        action = '#',
        method = 'post',
        onsubmit,
        error,
        processing = false,
        name = 'email',
        label = 'Email address',
        placeholder = 'you@example.com',
        submitLabel = 'Subscribe',
        class: className,
        ...restProps
    }: NewsletterArchiveProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="newsletter-archive"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <Heading
        id="{uid}-title"
        as="h2"
        class="mb-0 text-[clamp(1.75rem,1.4rem+1.5vw,2.75rem)]/[1.1]"
    >
        {title}
    </Heading>
    {#if description}
        <p class="mt-4 max-w-xl text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}

    <form
        {action}
        {method}
        {onsubmit}
        class="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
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
        <Button type="submit" size="lg" disabled={processing} class="h-10">
            {submitLabel}
        </Button>
    </form>
    <Field.Error
        id="{uid}-error"
        errors={error ? [{ message: error }] : undefined}
        class="mt-3"
    />

    {#if issues.length}
        <Heading
            as="h3"
            class="mt-14 mb-0 text-sm font-medium text-muted-foreground"
        >
            {archiveLabel}
        </Heading>
        <ol class="mt-4 border-t">
            {#each issues as issue (issue.href + issue.number)}
                <li
                    class="group/issue relative grid grid-cols-[3rem_1fr_auto] items-baseline gap-4 border-b py-4 has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50"
                >
                    <span class="text-sm text-muted-foreground tabular-nums">
                        {issue.number}
                    </span>
                    <a
                        href={issue.href}
                        class="font-medium text-pretty outline-none after:absolute after:inset-0 group-hover/issue:underline group-hover/issue:underline-offset-4"
                    >
                        {issue.title}
                    </a>
                    <time
                        datetime={issue.datetime}
                        class="text-sm text-muted-foreground tabular-nums"
                    >
                        {issue.date}
                    </time>
                </li>
            {/each}
        </ol>
    {/if}
</section>
