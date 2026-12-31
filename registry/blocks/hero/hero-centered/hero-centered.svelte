<script lang="ts" module>
    import type { ActionButtonEffect } from '@/components/action-button';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Snippet } from 'svelte';
    import type { WithElementRef } from '@/lib/utils.js';

    export type HeroLink = { label: string; href: string };

    export type HeroCenteredNote = { title: string; text?: string };

    export type HeroCenteredProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        primary?: HeroLink;
        secondary?: HeroLink | null;
        actions?: Snippet;
        media?: Snippet;
        notes?: HeroCenteredNote[];
        intro?:
            'none' | 'circle' | 'expand' | 'wipe' | 'wipe-up' | 'tilt' | 'drop';
        effect?: ActionButtonEffect;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { ActionButton } from '@/components/action-button';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'New: offline mode',
        title = 'Notes that find themselves',
        description = 'YourProject sorts, links and searches every note you take, so you find the right page without digging through folders.',
        primary = { label: 'Start free trial', href: '#' },
        secondary = { label: 'Book a demo', href: '#' },
        actions,
        media,
        notes = [
            { title: 'Sourdough, take four', text: 'Less water, longer rest.' },
            { title: 'Ferry times', text: 'Last one back at 21:40.' },
            { title: 'Monday stand-up', text: 'Move it to half past nine.' },
            { title: 'Page 112', text: 'The part about slow roads.' },
            { title: 'Dinner on Friday', text: 'Six people, one vegan.' },
            { title: 'Packing list', text: 'Rain jacket, charger, cards.' },
            { title: 'Launch checklist', text: 'Two points left, both small.' },
            { title: 'Books to return', text: 'Three, due on the 14th.' },
            { title: 'Knife sharpening', text: 'The shop closes at five.' },
            { title: 'That blue house', text: 'Ask who painted it.' },
            { title: 'Call with Mina', text: 'Send the draft before noon.' },
            { title: 'A good first line', text: 'It rained for a year.' },
        ],
        intro = 'none',
        effect = 'none',
        class: className,
        ...restProps
    }: HeroCenteredProps = $props();

    const scatter = [
        ['-4%', '34%', '-11deg'],
        ['26%', '12%', '7deg'],
        ['-22%', '58%', '-5deg'],
        ['38%', '20%', '13deg'],
        ['44%', '6%', '9deg'],
        ['-38%', '34%', '-14deg'],
        ['30%', '-10%', '11deg'],
        ['-46%', '26%', '-8deg'],
        ['-18%', '30%', '6deg'],
        ['42%', '4%', '-9deg'],
        ['-30%', '22%', '12deg'],
        ['24%', '-14%', '-6deg'],
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="hero-centered"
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

        <div class="mt-10 flex flex-wrap justify-center gap-3">
            {#if actions}
                {@render actions()}
            {:else}
                <ActionButton size="lg" href={primary.href} {effect}>
                    {primary.label}
                </ActionButton>
                {#if secondary}
                    <Button size="lg" href={secondary.href} variant="outline">
                        {secondary.label}
                    </Button>
                {/if}
            {/if}
        </div>
    </div>

    {#if media}
        <div
            data-intro={intro}
            class="mx-auto mt-16 max-w-6xl data-[intro=circle]:intro-circle data-[intro=drop]:intro-drop data-[intro=expand]:intro-expand data-[intro=tilt]:intro-tilt data-[intro=wipe]:intro-wipe data-[intro=wipe-up]:intro-wipe-up"
        >
            {@render media()}
        </div>
    {:else if notes.length}
        <div
            data-tlxk="hero-centered-wall"
            aria-hidden="true"
            class="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-3 sm:gap-4 lg:mt-20 lg:grid-cols-4"
        >
            {#each notes as note, i (i)}
                {const [x, y, turn] = $derived(scatter[i % scatter.length])}
                <div
                    data-first={i === 0 || undefined}
                    style:--move-from="{x}
                    {y}"
                    style:--turn-from={turn}
                    class="relative flex min-h-32 flex-col justify-between gap-4 rounded-[calc(var(--radius)*2)] border bg-card p-4 text-card-foreground view-steps [--move-to:0_0] [--turn-to:0deg] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:exit-crossing] [--view-from:0] [--view-steps:view-move,view-turn] [--view-to:0.27] data-first:z-1 data-first:border-primary data-first:bg-primary data-first:text-primary-foreground sm:min-h-36 sm:p-5"
                >
                    <p
                        class="text-base/snug font-medium text-balance sm:text-lg/snug"
                    >
                        {note.title}
                    </p>
                    {#if note.text}
                        <p class="text-sm text-pretty opacity-75 sm:text-base">
                            {note.text}
                        </p>
                    {/if}
                </div>
            {/each}
        </div>
    {/if}
</section>
