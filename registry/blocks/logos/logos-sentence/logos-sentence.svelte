<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosSentenceItem = { name: string; href?: string };

    export type LogosSentenceProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        before?: string;
        items?: LogosSentenceItem[];
        joiner?: string;
        after?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        before = 'Our chairs stand in the canteens of',
        items = [
            { name: 'Halden' },
            { name: 'Quillsby' },
            { name: 'Ostra' },
            { name: 'Brightfold' },
            { name: 'Pinecast' },
            { name: 'Marlow' },
        ],
        joiner = 'and',
        after = 'and in our own kitchen.',
        class: className,
        ...restProps
    }: LogosSentenceProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="logos-sentence"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <p
        class="font-heading text-[clamp(2.25rem,7vw,6rem)]/[1.05] font-semibold tracking-tight text-pretty text-muted-foreground"
    >
        {before}
        {#each items as item, i (item.name)}
            {i > 0 && i === items.length - 1 ? `${joiner} ` : ''}<svelte:element
                this={item.href ? 'a' : 'span'}
                href={item.href}
                data-tlxk="logos-sentence-name"
                class="text-foreground decoration-[0.06em] underline-offset-[0.12em] outline-none [a&]:hover:underline [a&]:focus-visible:underline"
            >
                {item.name}
            </svelte:element>{i < items.length - 2 ? ', ' : ' '}
        {/each}
        {after}
    </p>
</section>
