<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type GalleryFogProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        image?: string;
        alt?: string;
        link?: { label: string; href: string };
        clearLabel?: string;
        fogLabel?: string;
        brush?: number;
        duration?: number;
    };

    const PLACEHOLDER = `data:image/svg+xml,${encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000"><path fill="#8d8d8d" d="M0 0h1600v1000H0z"/><circle cx="1130" cy="290" r="120" fill="#e2e2e2"/><path fill="#6c6c6c" d="M0 560 330 300l300 250 260-190 380 290 330-200v550H0z"/><path fill="#474747" d="m0 720 420-150 380 170 420-130 380 120v270H0z"/><path fill="#2b2b2b" d="M0 850c400-90 900-70 1600 20v130H0z"/><path fill="#d4d4d4" d="M930 650h150v150H930z"/><path fill="#1e1e1e" d="m905 655 100-85 100 85zM990 725h35v75h-35z"/></svg>',
    )}`;
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { fog } from './fog.js';

    let {
        ref = $bindable(null),
        title = 'A cabin with a view',
        description = 'Wipe the window to look outside. It fogs up again after a while.',
        image,
        alt = '',
        link = { label: 'Book a night', href: '#book' },
        clearLabel = 'Clear the glass',
        fogLabel = 'Fog the glass',
        brush = 130,
        duration = 7000,
        class: className,
        ...restProps
    }: GalleryFogProps = $props();

    let picture = $state<HTMLImageElement | null>(null);
    let ready = $state(false);
    let cleared = $state(false);
</script>

<section
    bind:this={ref}
    data-tlxk="gallery-fog"
    {...restProps}
    class={cn(
        'relative isolate flex h-svh max-h-[60rem] min-h-[34rem] touch-pan-y flex-col justify-end overflow-clip bg-[oklch(0.25_0_0)] text-white',
        className,
    )}
>
    <img
        bind:this={picture}
        src={image || PLACEHOLDER}
        {alt}
        draggable="false"
        class="absolute inset-0 -z-10 size-full object-cover select-none"
    />
    <canvas
        {@attach (canvas) =>
            picture && canvas.parentElement
                ? fog(canvas, picture, canvas.parentElement, {
                      brush,
                      duration,
                      onready: () => (ready = true),
                  })
                : undefined}
        aria-hidden="true"
        class={cn(
            'absolute inset-0 -z-10 size-full motion-safe:transition-opacity motion-safe:duration-700',
            cleared && 'opacity-0',
        )}
    ></canvas>
    <div
        class="flex flex-wrap items-end justify-between gap-6 bg-linear-to-t from-black/75 via-black/50 to-transparent px-4 pt-32 pb-8 select-none sm:px-8"
    >
        <div class="max-w-xl">
            <Heading
                as="h2"
                class="mb-0 text-[clamp(2.25rem,1.3rem+3.4vw,4.5rem)]/[1] text-white"
            >
                {title}
            </Heading>
            {#if description}
                <p class="mt-4 text-lg text-pretty text-white/90">
                    {description}
                </p>
            {/if}
            {#if link}
                <a
                    href={link.href}
                    class="mt-6 inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-neutral-950 transition-colors outline-none hover:bg-white/85 focus-visible:ring-3 focus-visible:ring-white/60"
                >
                    {link.label}
                </a>
            {/if}
        </div>
        <button
            type="button"
            onclick={() => (cleared = !cleared)}
            class={cn(
                'inline-flex min-h-11 items-center rounded-full border border-white/50 bg-black/40 px-5 text-sm font-medium transition-colors outline-none hover:bg-black/60 focus-visible:ring-3 focus-visible:ring-white/60',
                !ready && 'invisible',
            )}
        >
            {cleared ? fogLabel : clearLabel}
        </button>
    </div>
</section>
