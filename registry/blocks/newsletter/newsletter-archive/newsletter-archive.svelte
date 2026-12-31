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
        description = 'A recipe letter for people who cook after work. Every Friday since 2025.',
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
    class={cn(
        'mx-auto grid max-w-6xl gap-x-16 gap-y-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]',
        className,
    )}
>
    <div class="lg:sticky lg:top-24 lg:self-start">
        <Heading id="{uid}-title" as="h2" class="mb-0">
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
            class="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row lg:flex-col"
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
                class="sm:flex-1 lg:flex-none"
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
    </div>

    {#if issues.length}
        <div>
            <Heading as="h3" class="mb-0 px-5 text-lg sm:px-6">
                {archiveLabel}
            </Heading>
            <ol
                role="list"
                class="group/list relative isolate mt-4 [anchor-scope:--newsletter-archive] before:absolute before:inset-x-0 before:top-[anchor(--newsletter-archive_top,0px)] before:-z-1 before:hidden before:h-[anchor-size(--newsletter-archive_height,0px)] before:rounded-[calc(var(--radius)*2)] before:bg-muted supports-[anchor-scope:--a]:before:block motion-safe:before:transition-[top,height] motion-safe:before:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:before:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
            >
                {#each issues as issue (issue.href + issue.number)}
                    <li
                        data-tlxk="newsletter-archive-issue"
                        class="group/issue relative grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 rounded-[calc(var(--radius)*2)] px-5 py-5 group-not-has-[li:hover,a:focus-visible]/list:first:[anchor-name:--newsletter-archive] hover:[anchor-name:--newsletter-archive] has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50 has-[a:focus-visible]:[anchor-name:--newsletter-archive] not-supports-[anchor-scope:--a]:hover:bg-muted sm:px-6 sm:py-6"
                    >
                        <span class="text-muted-foreground tabular-nums">
                            {issue.number}
                        </span>
                        <a
                            href={issue.href}
                            class="font-heading text-xl/snug font-semibold text-pretty outline-none after:absolute after:inset-0 sm:text-2xl/snug"
                        >
                            {issue.title}
                        </a>
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.75"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            class="size-5 self-center opacity-0 group-hover/issue:translate-x-0 group-hover/issue:opacity-100 group-has-[a:focus-visible]/issue:translate-x-0 group-has-[a:focus-visible]/issue:opacity-100 motion-safe:-translate-x-2 motion-safe:transition-[translate,opacity] motion-safe:duration-[calc(500ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                        >
                            <path d="M5 12h14m-6-6 6 6-6 6" />
                        </svg>
                        <time
                            datetime={issue.datetime}
                            class="col-start-2 mt-1 text-muted-foreground tabular-nums"
                        >
                            {issue.date}
                        </time>
                    </li>
                {/each}
            </ol>
        </div>
    {/if}
</section>
