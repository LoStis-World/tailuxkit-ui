<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TestimonialsWordsItem = {
        word: string;
        quote: string;
        name: string;
        role?: string;
    };

    export type TestimonialsWordsProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        items?: TestimonialsWordsItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'We asked four guests for one word',
        items = [
            {
                word: 'Quiet',
                quote: 'I heard rain, a kettle and my own thoughts. After two days I noticed I had stopped checking my phone.',
                name: 'Helene Brandt',
                role: 'Stayed five nights',
            },
            {
                word: 'Warm',
                quote: 'The stove was lit before we arrived, and there was soup on it. Nobody made a fuss about either.',
                name: 'Kofi Mensah',
                role: 'Stayed a weekend',
            },
            {
                word: 'Slow',
                quote: 'Breakfast took two hours, and that was the plan for the morning. I have started doing it at home.',
                name: 'Marta Kowalska',
                role: 'Stayed a week',
            },
            {
                word: 'Again',
                quote: 'We booked the same room for next autumn on the way to the train.',
                name: 'Sam and Priya Doyle',
                role: 'Third visit',
            },
        ],
        class: className,
        ...restProps
    }: TestimonialsWordsProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-words"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <Heading as="h2" class="mb-10 text-lg font-medium text-muted-foreground">
        {title}
    </Heading>
    <ul role="list" class="border-t">
        {#each items as item, i (item.word)}
            <li class="border-b">
                <details
                    name="{uid}-word"
                    open={i === 0}
                    data-tlxk="testimonials-words-item"
                    class="group [interpolate-size:allow-keywords] details-content:h-0 details-content:overflow-clip open:details-content:h-auto motion-safe:details-content:transition-[height,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-700 motion-safe:details-content:ease-[cubic-bezier(0.22,1,0.36,1)]"
                >
                    <summary
                        class="flex cursor-pointer list-none items-center gap-6 rounded-md py-4 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
                    >
                        <span
                            class="min-w-0 font-heading text-[clamp(3rem,13vw,9rem)]/[0.95] font-semibold tracking-tighter wrap-break-word text-muted-foreground transition-colors duration-500 group-open:text-[color:var(--primary-text,var(--primary))] group-hover:text-foreground group-open:group-hover:text-[color:var(--primary-text,var(--primary))]"
                        >
                            {item.word}
                        </span>
                        <span
                            class="ml-auto text-right group-open:invisible max-sm:hidden"
                        >
                            {item.name}
                        </span>
                        <span
                            aria-hidden="true"
                            class="relative grid size-12 shrink-0 place-items-center rounded-full border before:absolute before:h-px before:w-4 before:bg-current after:absolute after:h-4 after:w-px after:bg-current group-open:after:scale-y-0 max-sm:ml-auto motion-safe:after:transition-[scale] motion-safe:after:duration-500"
                        ></span>
                    </summary>
                    <figure
                        class="grid gap-4 pt-2 pb-10 md:grid-cols-[2fr_1fr] md:gap-10"
                    >
                        <blockquote class="leading-relaxed text-pretty">
                            <p>{item.quote}</p>
                        </blockquote>
                        <figcaption class="md:text-right">
                            <span class="block font-semibold">
                                {item.name}
                            </span>
                            {#if item.role}
                                <span class="block text-muted-foreground">
                                    {item.role}
                                </span>
                            {/if}
                        </figcaption>
                    </figure>
                </details>
            </li>
        {/each}
    </ul>
</section>
