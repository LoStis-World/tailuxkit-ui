<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosFeaturedLogo = { name: string; src?: PictureSource };

    export type LogosFeaturedProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        featured?: LogosFeaturedLogo & {
            quote: string;
            author: string;
            role: string;
        };
        logos?: LogosFeaturedLogo[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    const shapes = [
        'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z',
        'M12 2.5 21.5 12 12 21.5 2.5 12 12 2.5Z',
        'M12 3 21.5 20h-19L12 3Z',
        'M4 4h7v16H4zM13 4h7v7h-7zM13 13h7v7h-7z',
        'M12 2c1.7 4.6 5.4 8.3 10 10-4.6 1.7-8.3 5.4-10 10-1.7-4.6-5.4-8.3-10-10 4.6-1.7 8.3-5.4 10-10Z',
        'M3 12a9 9 0 0 1 18 0h-6a3 3 0 0 0-6 0H3Zm0 2h18v6H3z',
    ];

    let {
        ref = $bindable(null),
        title = 'Trusted by teams who cannot miss a shift',
        featured = {
            name: 'Halden',
            quote: 'We used to rebuild the rota every Sunday night. Now the week is planned before Friday lunch, and nobody calls in confused.',
            author: 'Ruth Abara',
            role: 'Ward manager, Halden Clinic',
        },
        logos = [
            { name: 'Quillsby' },
            { name: 'Ostra' },
            { name: 'Brightfold' },
            { name: 'Pinecast' },
            { name: 'Marlow' },
            { name: 'Kettle' },
        ],
        class: className,
        ...restProps
    }: LogosFeaturedProps = $props();
</script>

{#snippet mark(logo: LogosFeaturedLogo, i: number)}
    {#if logo.src}
        <Picture
            sizes="10rem"
            src={logo.src}
            alt={logo.name}
            loading="lazy"
            class="h-[1.5em] w-auto max-w-40 object-contain"
        />
    {:else}
        <span
            class="inline-flex items-center gap-[0.4em] font-heading font-semibold tracking-tight"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                class="size-[1.2em] fill-current"
            >
                <path d={shapes[i % shapes.length]} fill-rule="evenodd" />
            </svg>
            {logo.name}
        </span>
    {/if}
{/snippet}

<section
    bind:this={ref}
    data-tlxk="logos-featured"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    {#if title}
        <Heading display as="h2" class="mb-12 max-w-4xl text-balance sm:mb-16">
            {title}
        </Heading>
    {/if}
    {#if featured}
        <figure
            data-tlxk="logos-featured-card"
            class="view-track relative isolate flex min-h-[30rem] flex-col overflow-clip rounded-[calc(var(--radius)*3)] bg-foreground p-6 text-background sm:p-10 lg:p-14"
        >
            {#if !featured.src}
                <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    class="absolute -top-28 -right-28 -z-1 size-96 fill-current opacity-15 view-steps [--turn-from:-50deg] [--turn-to:0deg] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.05] [--view-steps:view-turn] [--view-to:0.46] sm:-right-24 lg:-top-20 lg:-right-20 lg:size-[44rem]"
                >
                    <path d={shapes[4]} fill-rule="evenodd" />
                </svg>
            {/if}
            <div class="text-2xl sm:text-3xl">{@render mark(featured, 4)}</div>
            <blockquote class="mt-auto max-w-lg pt-40 text-pretty">
                <p>“{featured.quote}”</p>
            </blockquote>
            <figcaption class="mt-6">
                <span class="block font-medium">{featured.author}</span>
                <span class="opacity-70">{featured.role}</span>
            </figcaption>
        </figure>
    {/if}
    <ul
        role="list"
        class="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 text-lg sm:mt-14 sm:flex sm:flex-wrap sm:justify-between sm:text-xl"
    >
        {#each logos as logo, i (logo.name)}
            <li>{@render mark(logo, i + 5)}</li>
        {/each}
    </ul>
</section>
