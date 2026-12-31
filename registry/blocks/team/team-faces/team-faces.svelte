<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TeamFacesMember = {
        name: string;
        role: string;
        photo?: PictureSource;
        href?: string;
    };

    export type TeamFacesProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        eyebrow?: string;
        title?: string;
        description?: string;
        members?: TeamFacesMember[];
        more?: { label: string; href: string } | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'Team',
        title = 'The people who keep your plants alive',
        description = 'Botanists, engineers and the care team, all in one room twice a week.',
        members = [
            { name: 'Aiko Tanaka', role: 'Botanist' },
            { name: 'Tomás Reyes', role: 'Lead engineer' },
            { name: 'Priya Nair', role: 'Product designer' },
            { name: 'Kofi Mensah', role: 'Soil and light' },
            { name: 'Lena Fischer', role: 'Plant librarian' },
            { name: 'Sam Okafor', role: 'Mobile engineer' },
            { name: 'Ines Sato', role: 'Design engineer' },
            { name: 'Jonas Berg', role: 'Care team' },
            { name: 'Maya Cohen', role: 'Care team' },
            { name: 'Ravi Patel', role: 'Data' },
            { name: 'Elin Holm', role: 'Photographer' },
        ],
        more = { label: 'Meet everyone', href: '#' },
        class: className,
        ...restProps
    }: TeamFacesProps = $props();

    const initials = (name: string) =>
        name
            .split(/\s+/)
            .map((part) => part.charAt(0))
            .slice(0, 2)
            .join('');
    const tints = [
        'bg-[oklch(0.92_0.04_150)] text-[oklch(0.35_0.06_150)] dark:bg-[oklch(0.32_0.04_150)] dark:text-[oklch(0.88_0.05_150)]',
        'bg-[oklch(0.92_0.04_80)] text-[oklch(0.38_0.06_80)] dark:bg-[oklch(0.32_0.04_80)] dark:text-[oklch(0.88_0.05_80)]',
        'bg-[oklch(0.92_0.03_250)] text-[oklch(0.36_0.06_250)] dark:bg-[oklch(0.32_0.04_250)] dark:text-[oklch(0.88_0.05_250)]',
    ];
</script>

<section
    bind:this={ref}
    data-tlxk="team-faces"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-12 max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <ul
        role="list"
        class="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
    >
        {#each members as member, i (member.name)}
            <li
                data-tlxk="team-faces-member"
                class="group/face relative grid aspect-square grid-rows-[minmax(0,1fr)] overflow-clip rounded-[calc(var(--radius)*2)] [&>*]:col-start-1 [&>*]:row-start-1"
            >
                {#if member.photo}
                    <Picture
                        box={1}
                        sizes={(zoom) =>
                            `(min-width: 80rem) ${zoom * 11.25}rem, (min-width: 64rem) ${zoom * 16}vw, (min-width: 48rem) ${zoom * 23}vw, ${zoom * 45}vw`}
                        src={member.photo}
                        alt=""
                        loading="lazy"
                        class="col-start-1 row-start-1 size-full object-cover grayscale transition-[filter,scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/face:scale-105 group-focus-within/face:grayscale-0 group-hover/face:scale-105 group-hover/face:grayscale-0 motion-reduce:transition-none"
                    />
                {:else}
                    <span
                        aria-hidden="true"
                        class={cn(
                            'grid place-items-center font-heading text-3xl font-semibold',
                            tints[i % tints.length],
                        )}
                    >
                        {initials(member.name)}
                    </span>
                {/if}
                <p
                    class="self-end bg-linear-to-t from-black/75 to-transparent px-3 pt-8 pb-3 text-white transition-[translate,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within/face:translate-y-0 group-focus-within/face:opacity-100 group-hover/face:translate-y-0 group-hover/face:opacity-100 motion-reduce:transition-none [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0"
                >
                    {#if member.href}
                        <a
                            href={member.href}
                            class="block font-medium outline-none after:absolute after:inset-0 focus-visible:after:ring-[3px] focus-visible:after:ring-ring focus-visible:after:ring-inset"
                        >
                            {member.name}
                        </a>
                    {:else}
                        <span class="block font-medium">{member.name}</span>
                    {/if}
                    <span class="block text-sm text-white/85">
                        {member.role}
                    </span>
                </p>
            </li>
        {/each}
        {#if more}
            <li
                class="relative grid aspect-square place-items-center rounded-[calc(var(--radius)*2)] bg-muted text-center transition-colors duration-500 has-[a:hover]:bg-primary has-[a:hover]:text-primary-foreground motion-reduce:transition-none"
            >
                <a
                    href={more.href}
                    class="px-4 font-semibold outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:ring-[3px] focus-visible:after:ring-ring/50"
                >
                    {more.label}
                    <span aria-hidden="true">→</span>
                </a>
            </li>
        {/if}
    </ul>
</section>
