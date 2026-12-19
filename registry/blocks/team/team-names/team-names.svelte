<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamNamesMember = { name: string; role: string; href?: string };

    export type TeamNamesProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        members?: TeamNamesMember[];
        footnote?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Credits',
        title = 'Made by twelve people and a lot of plants',
        members = [
            { name: 'Aiko Tanaka', role: 'botany' },
            { name: 'Tomás Reyes', role: 'engineering' },
            { name: 'Priya Nair', role: 'design' },
            { name: 'Kofi Mensah', role: 'soil and light' },
            { name: 'Lena Fischer', role: 'plant library' },
            { name: 'Sam Okafor', role: 'mobile' },
            { name: 'Ines Sato', role: 'design engineering' },
            { name: 'Jonas Berg', role: 'care' },
            { name: 'Maya Cohen', role: 'care' },
            { name: 'Ravi Patel', role: 'data' },
            { name: 'Elin Holm', role: 'photography' },
            { name: 'Noor Haddad', role: 'operations' },
        ],
        footnote = 'Plus 340 plants on the office windowsills, none of them fake.',
        class: className,
        ...restProps
    }: TeamNamesProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="team-names"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    {#if eyebrow}
        <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
    {/if}
    <Heading as="h2" class="mb-0 max-w-3xl">{title}</Heading>

    <ul
        role="list"
        data-tlxk="team-names-list"
        class="mt-12 flex flex-wrap items-baseline gap-x-3 gap-y-2 font-heading text-[clamp(1.75rem,1.1rem+2.6vw,3.25rem)]/[1.15] font-medium tracking-tight text-balance"
    >
        {#each members as member (member.name)}
            <li
                class="group/name flex items-baseline gap-x-2 text-foreground/60 transition-colors hover:text-foreground has-focus-visible:text-foreground [&:not(:last-child)]:after:text-foreground/20 [&:not(:last-child)]:after:content-['/'_/_'']"
            >
                {#if member.href}
                    <a
                        href={member.href}
                        class="rounded-sm text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                    >
                        {member.name}
                    </a>
                {:else}
                    <span>
                        {member.name}
                    </span>
                {/if}
                <span
                    class="font-sans text-sm font-normal tracking-normal text-muted-foreground"
                >
                    <span class="sr-only">,</span>
                    {member.role}
                </span>
            </li>
        {/each}
    </ul>

    {#if footnote}
        <p class="mt-12 max-w-xl text-pretty text-muted-foreground">
            {footnote}
        </p>
    {/if}
</section>
