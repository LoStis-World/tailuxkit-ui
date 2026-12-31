<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type BlogVideoClip = {
        title: string;
        summary?: string;
        category?: string;
        duration: string;
        href: string;
        src?: string;
        poster?: PictureSource;
        captions?: string;
    };

    export type BlogVideoProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        title?: string;
        more?: { label: string; href: string } | null;
        clips?: BlogVideoClip[];
        captionsLabel?: string;
        captionsLang?: string;
    };
</script>

<script lang="ts">
    import { tick } from 'svelte';
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        title = 'Watch',
        more = { label: 'All videos', href: '#' },
        clips = [
            {
                title: 'One night on the ridge with the last finishers',
                summary:
                    'The winners were home by noon. We stayed at the final checkpoint until the lamps stopped coming.',
                category: 'Race day',
                duration: '8:42',
                href: '#',
            },
            {
                title: 'How to run downhill without braking',
                category: 'Technique',
                duration: '3:15',
                href: '#',
            },
            {
                title: 'Forty years of pacing strangers',
                category: 'Portrait',
                duration: '5:58',
                href: '#',
            },
            {
                title: 'Packing for a long run in the rain',
                category: 'Gear',
                duration: '4:30',
                href: '#',
            },
            {
                title: 'A warm-up for people who skip warm-ups',
                category: 'Technique',
                duration: '3:01',
                href: '#',
            },
        ],
        captionsLabel = 'English',
        captionsLang = 'en',
        class: className,
        ...restProps
    }: BlogVideoProps = $props();

    const shades = [16, 10, 22, 13, 7];

    let index = $state(0);
    let stage = $state<HTMLElement | null>(null);
    let video = $state<HTMLVideoElement | null>(null);

    const clip = $derived(clips[index] ?? clips[0]);

    async function choose(event: MouseEvent, next: number) {
        if (event.metaKey || event.ctrlKey || event.shiftKey) {
            return;
        }

        event.preventDefault();
        index = next;
        await tick();
        stage?.scrollIntoView({ block: 'nearest' });
        video?.play().catch(() => {});
    }
</script>

{#snippet play(className: string)}
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        class={className}
    >
        <path
            d="M8 5.6v12.8a1 1 0 0 0 1.5.86l10.6-6.4a1 1 0 0 0 0-1.72L9.5 4.74A1 1 0 0 0 8 5.6Z"
        />
    </svg>
{/snippet}

<section
    bind:this={ref}
    data-tlxk="blog-video"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="mb-10 flex items-baseline justify-between gap-6">
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if more}
            <a
                href={more.href}
                class="shrink-0 rounded-sm font-medium underline underline-offset-4 outline-none hover:decoration-2 focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
                {more.label}
            </a>
        {/if}
    </div>

    {#if clip}
        <div
            class="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10"
        >
            <article
                bind:this={stage}
                data-tlxk="blog-video-stage"
                data-playable={clip.src ? '' : undefined}
                class="group/stage relative scroll-mt-20"
            >
                <div
                    style:--shade="{shades[index % shades.length]}%"
                    class="relative aspect-video overflow-clip rounded-[calc(var(--radius)*2)] bg-[color-mix(in_oklab,var(--foreground)_var(--shade),var(--background))]"
                >
                    {#if clip.src}
                        {#key index}
                            <!-- svelte-ignore a11y_media_has_caption -->
                            <video
                                bind:this={video}
                                src={clip.src}
                                poster={typeof clip.poster === 'object'
                                    ? clip.poster.img.src
                                    : clip.poster}
                                controls
                                playsinline
                                preload="none"
                                aria-label={clip.title}
                                class="size-full object-cover"
                            >
                                {#if clip.captions}
                                    <track
                                        kind="captions"
                                        src={clip.captions}
                                        srclang={captionsLang}
                                        label={captionsLabel}
                                        default
                                    />
                                {/if}
                            </video>
                        {/key}
                    {:else}
                        {#if clip.poster}
                            <Picture
                                box={16 / 9}
                                sizes={(zoom) =>
                                    `(min-width: 80rem) ${zoom * 49.75}rem, (min-width: 64rem) ${zoom * 61}vw, ${zoom * 94}vw`}
                                src={clip.poster}
                                alt=""
                                class="size-full object-cover"
                            />
                        {/if}
                        <span
                            aria-hidden="true"
                            class="absolute bottom-4 left-4 grid size-16 place-items-center rounded-full bg-foreground text-background motion-safe:transition-[scale] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover/stage:scale-110"
                        >
                            {@render play('size-7')}
                        </span>
                    {/if}
                </div>
                <div aria-live="polite">
                    <p class="mt-5 text-sm text-muted-foreground">
                        {#if clip.category}
                            <span class="me-2 font-medium text-primary">
                                {clip.category}
                            </span>
                        {/if}
                        <span class="tabular-nums">{clip.duration}</span>
                    </p>
                    <Heading as="h3" class="mt-2 mb-0 text-2xl sm:text-3xl">
                        <a
                            href={clip.href}
                            class="rounded-sm underline-offset-4 outline-none group-not-data-playable/stage:after:absolute group-not-data-playable/stage:after:inset-0 hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {clip.title}
                        </a>
                    </Heading>
                    {#if clip.summary}
                        <p
                            class="mt-3 max-w-2xl text-pretty text-muted-foreground"
                        >
                            {clip.summary}
                        </p>
                    {/if}
                </div>
            </article>

            <ol
                role="list"
                data-tlxk="blog-video-list"
                class="divide-y lg:-mt-4"
            >
                {#each clips as entry, i (i)}
                    <li>
                        <a
                            href={entry.href}
                            aria-current={i === index ? 'true' : undefined}
                            onclick={(event) => choose(event, i)}
                            class="group/clip flex gap-4 rounded-sm py-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            <span
                                aria-hidden="true"
                                style:--shade="{shades[i % shades.length]}%"
                                class="relative grid aspect-video w-32 shrink-0 place-items-center self-start overflow-clip rounded-[calc(var(--radius)*0.8)] bg-[color-mix(in_oklab,var(--foreground)_var(--shade),var(--background))]"
                            >
                                {#if entry.poster}
                                    <Picture
                                        sizes="8rem"
                                        src={entry.poster}
                                        alt=""
                                        loading="lazy"
                                        class="absolute inset-0 size-full object-cover"
                                    />
                                {/if}
                                <span
                                    class="relative grid size-7 place-items-center rounded-full bg-background text-foreground group-aria-[current]/clip:bg-primary group-aria-[current]/clip:text-primary-foreground"
                                >
                                    {@render play('size-3.5')}
                                </span>
                            </span>
                            <span class="min-w-0">
                                <span
                                    class="block leading-snug font-medium text-pretty bg-linear-to-r from-current to-current bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/clip:bg-size-[100%_1px] motion-reduce:transition-none"
                                >
                                    {entry.title}
                                </span>
                                <span
                                    class="mt-1 block text-sm text-muted-foreground tabular-nums"
                                >
                                    {entry.duration}
                                </span>
                            </span>
                        </a>
                    </li>
                {/each}
            </ol>
        </div>
    {/if}
</section>
