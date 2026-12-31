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
        before = 'The week is already planned at',
        items = [
            { name: 'Halden' },
            { name: 'Quillsby' },
            { name: 'Ostra' },
            { name: 'Brightfold' },
            { name: 'Pinecast' },
            { name: 'Marlow' },
        ],
        joiner = 'and',
        after = 'and in our own office.',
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
                class="bg-linear-to-r from-current to-current bg-[size:0%_0.05em] bg-[position:0_94%] bg-no-repeat text-foreground transition-[background-size] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none motion-reduce:transition-none [a&]:hover:bg-[size:100%_0.05em] [a&]:focus-visible:bg-[size:100%_0.05em]"
            >
                {item.name}
            </svelte:element>{i < items.length - 2 ? ', ' : ' '}
        {/each}
        {after}
    </p>
</section>
