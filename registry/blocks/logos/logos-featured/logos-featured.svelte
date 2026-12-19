<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type LogosFeaturedLogo = { name: string; src?: string };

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

{#snippet mark(logo: LogosFeaturedLogo, i: number, size: string)}
    {#if logo.src}
        <img
            src={logo.src}
            alt={logo.name}
            loading="lazy"
            class={cn('w-auto max-w-40 object-contain', size)}
        />
    {:else}
        <span
            class="inline-flex items-center gap-2 font-heading font-semibold tracking-tight"
        >
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                class={cn('fill-current', size, 'w-auto')}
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
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24', className)}
>
    {#if title}
        <Heading as="h2" class="mb-10 max-w-xl">{title}</Heading>
    {/if}
    <div class="grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        {#if featured}
            <figure
                data-tlxk="logos-featured-card"
                class="flex flex-col justify-between gap-10 rounded-[calc(var(--radius)*2.5)] bg-foreground p-8 text-background sm:p-10"
            >
                <div class="text-2xl">{@render mark(featured, 0, 'h-7')}</div>
                <blockquote
                    class="font-heading text-xl text-pretty sm:text-2xl"
                >
                    <p>“{featured.quote}”</p>
                </blockquote>
                <figcaption class="text-sm">
                    <span class="block font-medium">{featured.author}</span>
                    <span class="opacity-70">{featured.role}</span>
                </figcaption>
            </figure>
        {/if}
        <ul
            role="list"
            class="grid grid-cols-2 gap-px overflow-clip rounded-[calc(var(--radius)*2.5)] border bg-border"
        >
            {#each logos as logo, i (logo.name)}
                <li
                    class="grid min-h-28 place-items-center bg-background px-4 text-lg text-muted-foreground"
                >
                    {@render mark(logo, i + 1, 'h-5')}
                </li>
            {/each}
        </ul>
    </div>
</section>
