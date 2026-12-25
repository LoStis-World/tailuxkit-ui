<script lang="ts" module>
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaPromptExample = { label: string; href: string };

    export type CtaPromptProps = WithElementRef<
        Omit<HTMLAttributes<HTMLElement>, 'onsubmit'>
    > & {
        title?: string;
        description?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        processing?: boolean;
        name?: string;
        placeholder?: string;
        hint?: string;
        submitLabel?: string;
        examplesLabel?: string;
        examples?: CtaPromptExample[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        title = 'What should we build for you?',
        description = 'Describe it in a sentence or two. A carpenter reads it and calls you back.',
        action = '#',
        method = 'get',
        onsubmit,
        processing = false,
        name = 'request',
        placeholder = 'A bookshelf that fits under the stairs …',
        hint = 'Rough measurements help.',
        submitLabel = 'Send request',
        examplesLabel = 'Or start from one of these',
        examples = [
            { label: 'A bench for the hallway', href: '#' },
            { label: 'A loft bed with a desk', href: '#' },
            { label: 'New fronts for an old kitchen', href: '#' },
        ],
        class: className,
        ...restProps
    }: CtaPromptProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="cta-prompt"
    {...restProps}
    class={cn('mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div class="mb-10 text-center">
        <Heading as="h2" id="{uid}-title" class="mb-0 text-balance sm:text-5xl">
            {title}
        </Heading>
        {#if description}
            <p
                id="{uid}-description"
                class="mt-4 text-lg text-balance text-muted-foreground"
            >
                {description}
            </p>
        {/if}
    </div>
    <form
        {action}
        {method}
        {onsubmit}
        class="rounded-[calc(var(--radius)*2.5)] border border-input bg-card p-3 shadow-lg shadow-foreground/5 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50"
    >
        <textarea
            {name}
            {placeholder}
            required
            rows="3"
            aria-labelledby="{uid}-title"
            aria-describedby={description ? `${uid}-description` : undefined}
            class="block field-sizing-content max-h-96 min-h-28 w-full resize-none bg-transparent p-3 text-xl outline-none placeholder:text-muted-foreground sm:text-2xl"
        ></textarea>
        <div class="flex flex-wrap items-center justify-between gap-3 ps-3">
            <p class="text-sm text-muted-foreground">{hint}</p>
            <Button
                type="submit"
                disabled={processing}
                class="h-11 rounded-full px-6 font-semibold"
            >
                {submitLabel}
            </Button>
        </div>
    </form>
    {#if examples.length}
        <p class="mt-8 mb-3 text-center text-sm text-muted-foreground">
            {examplesLabel}
        </p>
        <ul role="list" class="flex flex-wrap justify-center gap-2">
            {#each examples as example (example.label)}
                <li>
                    <a
                        href={example.href}
                        class="block rounded-full border px-4 py-2 text-sm font-medium transition-colors outline-none hover:border-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {example.label}
                    </a>
                </li>
            {/each}
        </ul>
    {/if}
</section>
