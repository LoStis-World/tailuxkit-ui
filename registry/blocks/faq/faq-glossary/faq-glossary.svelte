<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type FaqGlossaryTerm = { term: string; definition: string };

    export type FaqGlossaryProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        terms?: FaqGlossaryTerm[];
        lettersLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Glossary',
        title = 'Words you will meet in the app',
        description = 'Short answers to the terms people ask us about most.',
        terms = [
            {
                term: 'Album',
                definition:
                    'A set of photos you pick by hand. A photo can sit in many albums and still counts once towards your storage.',
            },
            {
                term: 'Archive',
                definition:
                    'Photos you keep but do not want in your timeline. They stay searchable.',
            },
            {
                term: 'Backup',
                definition:
                    'The copy we keep of every photo you upload, at the size you took it.',
            },
            {
                term: 'Bin',
                definition:
                    'Where deleted photos wait for 30 days before they are gone for good.',
            },
            {
                term: 'EXIF',
                definition:
                    'Details your camera writes into a photo, such as the date, the lens and sometimes the place.',
            },
            {
                term: 'Live photo',
                definition:
                    'A still with a short clip around it. We keep both parts together.',
            },
            {
                term: 'RAW',
                definition:
                    'An unprocessed file straight from the camera sensor. We store it next to a preview you can open anywhere.',
            },
            {
                term: 'Shared album',
                definition:
                    'An album other people can see and add to, with or without an account.',
            },
        ],
        lettersLabel = 'Jump to letter',
        class: className,
        ...restProps
    }: FaqGlossaryProps = $props();

    const uid = $props.id();

    const groups = $derived.by(() => {
        const list: { letter: string; entries: FaqGlossaryTerm[] }[] = [];

        for (const entry of [...terms].sort((a, b) =>
            a.term.localeCompare(b.term),
        )) {
            const letter = entry.term.charAt(0).toUpperCase();
            const last = list.at(-1);

            if (last?.letter === letter) {
                last.entries.push(entry);
            } else {
                list.push({ letter, entries: [entry] });
            }
        }

        return list;
    });
</script>

<section
    bind:this={ref}
    data-tlxk="faq-glossary"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-32', className)}
>
    <div class="max-w-3xl">
        {#if eyebrow}
            <p class="mb-5 text-sm font-medium text-muted-foreground">
                {eyebrow}
            </p>
        {/if}
        <Heading display as="h2" class="mb-0 text-balance">
            {title}
        </Heading>
        {#if description}
            <p class="mt-6 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <nav
        data-tlxk="faq-glossary-letters"
        aria-label={lettersLabel}
        class="sticky top-0 z-10 mt-10 -mx-4 border-b bg-background/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6"
    >
        <ul role="list" class="flex flex-wrap gap-1">
            {#each groups as group (group.letter)}
                <li>
                    <a
                        href="#{uid}-{group.letter}"
                        class="grid size-9 place-items-center rounded-full text-sm font-medium outline-none hover:bg-muted focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {group.letter}
                    </a>
                </li>
            {/each}
        </ul>
    </nav>

    <div class="divide-y">
        {#each groups as group (group.letter)}
            <div
                data-tlxk="faq-glossary-group"
                class="grid gap-6 py-10 sm:grid-cols-[8rem_1fr] sm:gap-8 sm:py-14 lg:grid-cols-[14rem_1fr]"
            >
                <Heading
                    as="h3"
                    id="{uid}-{group.letter}"
                    class="mb-0 scroll-mt-24 text-7xl/[0.8] font-medium tracking-tight sm:sticky sm:top-28 sm:self-start sm:text-8xl/[0.8] lg:text-[10rem]/[0.8]"
                >
                    {group.letter}
                </Heading>
                <dl class="grid gap-y-10">
                    {#each group.entries as entry (entry.term)}
                        <div>
                            <dt
                                class="font-heading text-2xl/tight font-medium tracking-tight"
                            >
                                {entry.term}
                            </dt>
                            <dd
                                class="mt-3 max-w-prose text-pretty text-muted-foreground"
                            >
                                {entry.definition}
                            </dd>
                        </div>
                    {/each}
                </dl>
            </div>
        {/each}
    </div>
</section>
