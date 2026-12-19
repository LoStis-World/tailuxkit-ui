<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type NewsletterTopic = {
        value: string;
        title: string;
        description?: string;
        perMonth: number;
        checked?: boolean;
    };

    export type NewsletterTopicsProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        topicsLabel?: string;
        topics?: NewsletterTopic[];
        topicsName?: string;
        totalLabel?: string;
        totalUnit?: string;
        emptyLabel?: string;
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
    import { Checkbox } from '@/components/checkbox';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Only the recipes you would cook',
        description = 'Tick what you like. The number below shows how often we would write.',
        topicsLabel = 'Topics',
        topics = [
            {
                value: 'weeknight',
                title: 'Weeknight dinners',
                description: 'On the table in half an hour.',
                perMonth: 4,
                checked: true,
            },
            {
                value: 'baking',
                title: 'Baking',
                description: 'Bread, buns and one cake.',
                perMonth: 2,
            },
            {
                value: 'sunday',
                title: 'Long Sundays',
                description: 'Things that simmer while you read.',
                perMonth: 1,
                checked: true,
            },
            {
                value: 'pantry',
                title: 'Pantry finds',
                description: 'One jar and five ways to use it.',
                perMonth: 1,
            },
        ],
        topicsName = 'topics[]',
        totalLabel = 'You would get',
        totalUnit = 'emails a month',
        emptyLabel = 'Pick at least one topic',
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
    }: NewsletterTopicsProps = $props();

    const uid = $props.id();

    let changed = $state<Record<string, boolean>>({});

    const picked = $derived(
        topics.filter(
            ({ value, checked = false }) => changed[value] ?? checked,
        ),
    );
</script>

<section
    bind:this={ref}
    data-tlxk="newsletter-topics"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <Heading id="{uid}-title" as="h2" class="mb-0">{title}</Heading>
    {#if description}
        <p class="mt-4 max-w-xl text-lg text-pretty text-muted-foreground">
            {description}
        </p>
    {/if}

    <form {action} {method} {onsubmit} class="mt-10">
        <fieldset>
            <legend class="sr-only">{topicsLabel}</legend>
            <div class="grid gap-3 sm:grid-cols-2">
                {#each topics as topic, i (i)}
                    <label
                        data-tlxk="newsletter-topics-topic"
                        class="flex cursor-pointer gap-3 rounded-[calc(var(--radius)*1.6)] border p-4 transition-colors hover:bg-primary/5 has-checked:border-primary/30 has-checked:bg-primary/5 sm:p-5 dark:has-checked:border-primary/20 dark:has-checked:bg-primary/10"
                    >
                        <Checkbox
                            name={topicsName}
                            value={topic.value}
                            bind:checked={
                                () =>
                                    changed[topic.value] ??
                                    topic.checked ??
                                    false,
                                (checked) => (changed[topic.value] = checked)
                            }
                            {@attach (node: HTMLInputElement) => {
                                node.setCustomValidity(
                                    i === 0 && !picked.length ? emptyLabel : '',
                                );
                            }}
                            class="mt-1"
                        />
                        <span class="min-w-0 flex-1">
                            <span
                                class="flex items-baseline justify-between gap-3"
                            >
                                <span class="font-medium">{topic.title}</span>
                                <span
                                    class="text-sm text-muted-foreground tabular-nums"
                                >
                                    {topic.perMonth}×
                                </span>
                            </span>
                            {#if topic.description}
                                <span
                                    class="mt-1 block text-sm text-pretty text-muted-foreground"
                                >
                                    {topic.description}
                                </span>
                            {/if}
                        </span>
                    </label>
                {/each}
            </div>
        </fieldset>

        <div
            class="mt-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between"
        >
            <p aria-live="polite" aria-atomic="true" class="text-sm">
                {#if picked.length}
                    <span class="text-muted-foreground">{totalLabel}</span>
                    <strong
                        class="mx-1 text-2xl font-semibold tracking-tight tabular-nums"
                    >
                        {picked.reduce(
                            (sum, { perMonth }) => sum + perMonth,
                            0,
                        )}
                    </strong>
                    <span class="text-muted-foreground">{totalUnit}</span>
                {:else}
                    {emptyLabel}
                {/if}
            </p>
            <div class="flex flex-col gap-3 sm:flex-row md:w-96">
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
            </div>
        </div>
        <Field.Error
            id="{uid}-error"
            errors={error ? [{ message: error }] : undefined}
            class="mt-3"
        />
    </form>
</section>
