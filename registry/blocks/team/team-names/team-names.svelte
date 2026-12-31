<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamNamesMember = {
        name: string;
        role: string;
        photo?: PictureSource;
        href?: string;
    };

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
    import { Picture } from '@/components/picture';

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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if eyebrow}
        <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
    {/if}
    <Heading as="h2" class="mb-0 max-w-3xl">{title}</Heading>

    <ul
        role="list"
        data-tlxk="team-names-list"
        class="mt-14 flex flex-wrap items-baseline pointer-fine:has-[img]:mt-28 gap-x-4 gap-y-4 font-heading text-[clamp(1.5rem,1.3rem+0.9vw,2.125rem)]/[1.3] font-semibold tracking-tight text-balance"
    >
        {#each members as member (member.name)}
            <li
                class="group/name flex items-baseline gap-x-2 transition-opacity duration-500 [ul:hover_&:not(:hover)]:opacity-60 motion-reduce:transition-none max-sm:after:hidden [&:not(:last-child)]:after:ms-2 [&:not(:last-child)]:after:font-normal [&:not(:last-child)]:after:text-primary [&:not(:last-child)]:after:content-['/'_/_'']"
            >
                <span class="relative">
                    {#if member.photo}
                        <Picture
                            sizes="6rem"
                            src={member.photo}
                            alt=""
                            loading="lazy"
                            class="me-2 inline-block size-10 rounded-full object-cover align-middle pointer-fine:pointer-events-none pointer-fine:absolute pointer-fine:bottom-full pointer-fine:left-1/2 pointer-fine:z-1 pointer-fine:-ms-12 pointer-fine:me-0 pointer-fine:mb-1 pointer-fine:size-24 pointer-fine:max-w-none pointer-fine:origin-bottom pointer-fine:translate-y-4 pointer-fine:scale-40 pointer-fine:-rotate-12 pointer-fine:opacity-0 pointer-fine:shadow-xl pointer-fine:ring-4 pointer-fine:ring-background pointer-fine:transition-[opacity,translate,scale,rotate] pointer-fine:duration-500 pointer-fine:ease-[cubic-bezier(0.22,1,0.36,1)] pointer-fine:group-hover/name:translate-y-0 pointer-fine:group-hover/name:scale-100 pointer-fine:group-hover/name:rotate-0 pointer-fine:group-hover/name:opacity-100 pointer-fine:group-has-focus-visible/name:translate-y-0 pointer-fine:group-has-focus-visible/name:scale-100 pointer-fine:group-has-focus-visible/name:rotate-0 pointer-fine:group-has-focus-visible/name:opacity-100 motion-reduce:transition-none"
                        />
                    {/if}
                    {#if member.href}
                        <a
                            href={member.href}
                            class="rounded-sm underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {member.name}
                        </a>
                    {:else}
                        {member.name}
                    {/if}
                </span>
                <span
                    class="font-sans text-base font-normal tracking-normal text-muted-foreground"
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
