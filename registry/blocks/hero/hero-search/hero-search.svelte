<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroSearchField = {
        label: string;
        name: string;
        placeholder?: string;
        type?: 'text' | 'search' | 'date' | 'number';
    };

    export type HeroSearchStat = {
        value: string;
        label: string;
        progress?: number;
    };

    export type HeroSearchProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        accent?: string;
        description?: string;
        fields?: HeroSearchField[];
        submit?: string;
        action?: string;
        method?: 'get' | 'post';
        stat?: HeroSearchStat | null;
        note?: string;
        media?: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Heading } from '@/components/heading';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        eyebrow = 'Search that keeps up',
        title = 'Every note you ever wrote,',
        accent = 'one search away.',
        description = 'Type a word, a name or a date. YourProject looks through titles, text and attachments at once.',
        fields = [
            {
                label: 'Search for',
                name: 'q',
                placeholder: 'Pricing call',
                type: 'search',
            },
            { label: 'In', name: 'space', placeholder: 'All spaces' },
            { label: 'Written after', name: 'after', type: 'date' },
        ],
        submit = 'Search notes',
        action = '#',
        method = 'get',
        stat = { value: '87%', label: 'Found on the first try', progress: 87 },
        note = 'Two million notes searched every day',
        media,
        class: className,
        ...restProps
    }: HeroSearchProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="hero-search"
    {...restProps}
    class={cn(
        'relative isolate flex min-h-[min(52rem,92svh)] flex-col overflow-clip text-white',
        className,
    )}
>
    <div
        class="absolute inset-0 -z-10 bg-[oklch(0.32_0_0)] [&_img]:size-full [&_img]:object-cover [&_picture]:contents"
    >
        {@render media?.()}
        <div
            aria-hidden="true"
            class="absolute inset-0 bg-linear-to-b from-black/55 via-black/15 to-black/65"
        ></div>
    </div>

    <div
        class="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10 px-4 pt-28 pb-6 sm:px-6 sm:pb-8"
    >
        <div class="flex flex-1 flex-col gap-10 lg:flex-row lg:items-start">
            <div class="flex flex-1 flex-col items-start self-center">
                {#if eyebrow}
                    <p
                        class="mb-6 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur-sm"
                    >
                        {eyebrow}
                    </p>
                {/if}
                <Heading
                    as="h1"
                    display
                    class="mb-0 max-w-3xl text-[clamp(2.75rem,1.6rem+4.4vw,6rem)]/[0.98] text-white"
                >
                    {title}
                    {#if accent}
                        <span
                            class="rounded-[0.12em] bg-primary box-decoration-clone px-[0.12em] text-primary-foreground"
                        >
                            {accent}
                        </span>
                    {/if}
                </Heading>
                {#if description}
                    <p class="mt-6 max-w-lg text-lg text-pretty text-white/85">
                        {description}
                    </p>
                {/if}
            </div>

            {#if stat}
                <aside
                    aria-label={stat.label}
                    data-tlxk="hero-search-stat"
                    class="w-full max-w-60 rounded-[calc(var(--radius)*1.5)] border border-white/20 bg-black/35 p-5 backdrop-blur-md"
                >
                    <p
                        class="font-heading text-4xl font-semibold tracking-tight"
                    >
                        {stat.value}
                    </p>
                    <p class="mt-1 text-sm text-white/80">{stat.label}</p>
                    {#if stat.progress !== undefined}
                        <div
                            aria-hidden="true"
                            class="mt-4 h-1.5 overflow-clip rounded-full bg-white/20"
                        >
                            <div
                                style:width="{Math.min(
                                    Math.max(stat.progress, 0),
                                    100,
                                )}%"
                                class="h-full rounded-full bg-primary"
                            ></div>
                        </div>
                    {/if}
                </aside>
            {/if}
        </div>

        {#if fields.length}
            <form
                {action}
                {method}
                role="search"
                data-tlxk="hero-search-form"
                class="grid gap-1 rounded-[calc(var(--radius)*2)] bg-background p-2 text-foreground shadow-xl md:flex md:items-stretch md:gap-0"
            >
                {#each fields as field (field.name)}
                    <label
                        for="{uid}-{field.name}"
                        class="flex flex-1 flex-col justify-center rounded-[calc(var(--radius)*1.25)] px-4 py-2.5 transition-colors focus-within:bg-muted hover:bg-muted md:min-w-0 md:not-first:rounded-s-none md:not-first:border-s md:not-last-of-type:rounded-e-none"
                    >
                        <span class="text-xs font-medium text-muted-foreground">
                            {field.label}
                        </span>
                        <Input
                            id="{uid}-{field.name}"
                            name={field.name}
                            type={field.type ?? 'text'}
                            placeholder={field.placeholder}
                            class="h-auto rounded-none border-0 bg-transparent p-0 text-base font-medium placeholder:text-foreground/60 focus-visible:ring-0 md:text-base dark:bg-transparent"
                        />
                    </label>
                {/each}
                <Button
                    type="submit"
                    size="lg"
                    class="h-auto min-h-12 px-6 md:ms-2"
                >
                    {submit}
                </Button>
            </form>
        {/if}

        {#if note}
            <p class="text-xs tracking-wider text-white/75 uppercase">
                {note}
            </p>
        {/if}
    </div>
</section>
