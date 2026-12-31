<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TestimonialsMarkerProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        quote?: string;
        name?: string;
        role?: string;
        avatar?: PictureSource;
        company?: string;
    };
</script>

<script lang="ts">
    import { Picture } from '@/components/picture';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        quote = 'We moved forty years of recipes out of a drawer. Now ==every cook finds the right one in seconds==, and ==nobody asks me on my day off==.',
        name = 'Lucía Ferrer',
        role = 'Head chef',
        avatar,
        company = 'Casa Ferrer',
        class: className,
        ...restProps
    }: TestimonialsMarkerProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-marker"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-32', className)}
>
    <figure>
        <blockquote
            class="font-heading text-[clamp(2rem,6.2vw,5.25rem)]/[1.12] font-medium tracking-tight text-balance"
        >
            <p>
                {#each quote.split('==') as part, i (i)}{#if i % 2}<mark
                            class="text-marker text-marker-draw bg-transparent text-inherit [--marker-color:color-mix(in_oklab,var(--primary)_35%,transparent)]"
                        >
                            {part}
                        </mark>{:else}{part}{/if}{/each}
            </p>
        </blockquote>
        <figcaption
            class="mt-12 flex flex-wrap items-center gap-x-4 gap-y-6 border-t pt-6 sm:mt-16"
        >
            {#if avatar}
                <Picture
                    sizes="3.5rem"
                    src={avatar}
                    alt=""
                    loading="lazy"
                    class="size-14 rounded-full object-cover"
                />
            {/if}
            <span>
                <span class="block font-semibold">{name}</span>
                {#if role}
                    <span class="block text-muted-foreground">{role}</span>
                {/if}
            </span>
            {#if company}
                <span
                    class="ml-auto font-heading text-xl font-semibold tracking-tight"
                >
                    {company}
                </span>
            {/if}
        </figcaption>
    </figure>
</section>
