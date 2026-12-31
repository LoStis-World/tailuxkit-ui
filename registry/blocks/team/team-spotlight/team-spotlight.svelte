<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamSpotlightMember = {
        name: string;
        role: string;
        initials: string;
        bio: string;
        photo?: PictureSource;
        facts?: string[];
    };

    export type TeamSpotlightProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        legend?: string;
        members?: TeamSpotlightMember[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Meet the team',
        title = 'One person at a time',
        legend = 'Choose a person',
        members = [
            {
                name: 'Mara Lindqvist',
                role: 'Founder',
                initials: 'ML',
                bio: 'Mara ran a plant nursery for ten years and watched customers lose the same plants every summer. She started the app so nobody has to guess when to water again.',
                facts: ['Utrecht', '212 plants at home', 'Favorite: Monstera'],
            },
            {
                name: 'Tomás Reyes',
                role: 'Lead engineer',
                initials: 'TR',
                bio: 'Tomás builds the parts you never see, like the sync that checks the weather where your plants live and moves reminders when it rains.',
                facts: ['Mexico City', '38 plants', 'Favorite: Agave'],
            },
            {
                name: 'Priya Nair',
                role: 'Product designer',
                initials: 'PN',
                bio: 'Priya designs every screen for one hand and a watering can in the other, and tests each change with people who have never kept a plant alive.',
                facts: ['Bengaluru', '54 plants', 'Favorite: Pothos'],
            },
            {
                name: 'Aiko Tanaka',
                role: 'Botanist',
                initials: 'AT',
                bio: 'Aiko writes the care plans. Each one is checked against how the plant grows in the wild, not how it looks in a shop.',
                facts: ['Osaka', '90 plants', 'Favorite: Fern'],
            },
        ],
        class: className,
        ...restProps
    }: TeamSpotlightProps = $props();

    const uid = $props.id();

    const tints = [
        'bg-foreground/10',
        'bg-foreground/16',
        'bg-foreground/7',
        'bg-foreground/13',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="team-spotlight"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
    </div>

    <fieldset
        style:--count={members.length}
        class="grid grid-cols-[repeat(var(--count),auto)_1fr] gap-x-3"
    >
        <legend class="sr-only">{legend}</legend>
        {#each members as member, i (member.name)}
            <input
                type="radio"
                name="{uid}-person"
                id="{uid}-{i}"
                checked={i === 0}
                class="sr-only"
            />
            <label
                for="{uid}-{i}"
                data-tlxk="team-spotlight-tab"
                style:grid-column={i + 1}
                class="row-start-2 mt-6 grid h-20 w-16 cursor-pointer place-items-center overflow-clip rounded-[calc(var(--radius)*1.5)] text-sm font-semibold opacity-60 outline-2 outline-offset-3 outline-transparent transition-[opacity,outline-color] duration-500 hover:opacity-100 motion-reduce:transition-none [:checked+&]:opacity-100 [:checked+&]:outline-primary [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
            >
                <span
                    aria-hidden="true"
                    class={cn(
                        'grid size-full place-items-center text-foreground/70',
                        tints[i % tints.length],
                    )}
                >
                    {#if member.photo}
                        <Picture
                            sizes="4rem"
                            src={member.photo}
                            alt=""
                            class="size-full object-cover"
                        />
                    {:else}
                        {member.initials}
                    {/if}
                </span>
                <span class="sr-only">{member.name}</span>
            </label>
            <article
                data-tlxk="team-spotlight-panel"
                class="col-span-full row-start-1 hidden gap-8 md:grid-cols-[minmax(0,24rem)_1fr] md:gap-14 [:checked+label+&]:grid"
            >
                <div
                    class={cn(
                        'aspect-4/5 overflow-clip rounded-[calc(var(--radius)*2.5)] [clip-path:inset(0_round_calc(var(--radius)*2.5))] motion-safe:transition-[clip-path] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:[clip-path:inset(0_100%_0_0_round_calc(var(--radius)*2.5))]',
                        tints[i % tints.length],
                    )}
                >
                    {#if member.photo}
                        <Picture
                            box={4 / 5}
                            sizes={(zoom) =>
                                `(min-width: 80rem) ${zoom * 24}rem, (min-width: 64rem) ${zoom * 38}vw, (min-width: 48rem) ${zoom * 50}vw, ${zoom * 92}vw`}
                            src={member.photo}
                            alt={member.name}
                            class="size-full object-cover"
                        />
                    {/if}
                </div>
                <div
                    class="flex flex-col justify-end motion-safe:transition-[opacity,translate] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:starting:-translate-x-4 motion-safe:starting:opacity-0"
                >
                    <p class="text-muted-foreground">{member.role}</p>
                    <Heading
                        as="h3"
                        class="mt-1 mb-0 text-2xl font-semibold sm:text-3xl"
                    >
                        {member.name}
                    </Heading>
                    <p class="mt-5 max-w-xl text-pretty text-muted-foreground">
                        {member.bio}
                    </p>
                    {#if member.facts?.length}
                        <ul
                            role="list"
                            class="mt-8 flex flex-wrap gap-x-6 gap-y-2"
                        >
                            {#each member.facts as fact (fact)}
                                <li class="font-medium">
                                    {fact}
                                </li>
                            {/each}
                        </ul>
                    {/if}
                </div>
            </article>
        {/each}
    </fieldset>
</section>
