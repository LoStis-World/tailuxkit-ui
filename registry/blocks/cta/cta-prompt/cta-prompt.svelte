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
    class={cn('mx-auto max-w-5xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    <div class="mb-12 text-center">
        <Heading display as="h2" id="{uid}-title" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p
                id="{uid}-description"
                class="mx-auto mt-6 max-w-xl text-balance text-muted-foreground"
            >
                {description}
            </p>
        {/if}
    </div>
    <form
        {action}
        {method}
        {onsubmit}
        class="mx-auto max-w-4xl rounded-[calc(var(--radius)*3)] border border-input bg-card p-3 shadow-2xl shadow-black/8 transition-[border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50"
    >
        <textarea
            {name}
            {placeholder}
            required
            rows="3"
            aria-labelledby="{uid}-title"
            aria-describedby={description ? `${uid}-description` : undefined}
            class="block field-sizing-content max-h-96 min-h-36 w-full resize-none bg-transparent p-3 text-2xl/snug tracking-tight outline-none placeholder:text-muted-foreground sm:p-5 sm:text-4xl/snug"
        ></textarea>
        <div
            class="flex flex-wrap items-center justify-between gap-3 ps-3 sm:ps-5"
        >
            <p class="text-sm text-muted-foreground">{hint}</p>
            <Button
                size="lg"
                type="submit"
                disabled={processing}
                class="rounded-full font-semibold"
            >
                {submitLabel}
            </Button>
        </div>
    </form>
    {#if examples.length}
        <p class="mt-10 mb-4 text-center text-sm text-muted-foreground">
            {examplesLabel}
        </p>
        <ul role="list" class="flex flex-wrap justify-center gap-2">
            {#each examples as example (example.label)}
                <li>
                    <a
                        href={example.href}
                        class="block rounded-full border bg-card px-5 py-2.5 text-sm font-medium transition-colors duration-300 outline-none hover:border-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {example.label}
                    </a>
                </li>
            {/each}
        </ul>
    {/if}
</section>
