<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TestimonialsSwitchItem = {
        quote: string;
        name: string;
        role: string;
        initials: string;
        link?: { label: string; href: string };
    };

    export type TestimonialsSwitchProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        legend?: string;
        items?: TestimonialsSwitchItem[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        eyebrow = 'What people say',
        legend = 'Choose a testimonial',
        items = [
            {
                quote: 'I moved my whole photo portfolio over in an evening. Two clients booked me through it in the first week.',
                name: 'Mara Lind',
                role: 'Wedding photographer',
                initials: 'ML',
                link: { label: 'See her site', href: '#' },
            },
            {
                quote: 'The templates look like a designer made them, because one did. I only changed the fonts and my case studies.',
                name: 'Jonas Berg',
                role: 'Product designer',
                initials: 'JB',
                link: { label: 'See his site', href: '#' },
            },
            {
                quote: 'Our studio site loads fast on phones and I can update the project list myself without asking a developer.',
                name: 'Ines Sato',
                role: 'Architecture studio',
                initials: 'IS',
                link: { label: 'See the studio', href: '#' },
            },
        ],
        class: className,
        ...restProps
    }: TestimonialsSwitchProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="testimonials-switch"
    {...restProps}
    class={cn('mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div
        class="rounded-[calc(var(--radius)*3)] bg-foreground p-7 text-background sm:p-12 lg:p-16"
    >
        {#if eyebrow}<p
                class="mb-10 text-sm font-medium text-background/70 lg:mb-16"
            >
                {eyebrow}
            </p>{/if}
        <fieldset
            style:--n={items.length}
            class="grid gap-x-16 md:grid-cols-[auto_minmax(0,1fr)] md:grid-rows-[repeat(var(--n),auto)_1fr] lg:gap-x-28"
        >
            <legend class="sr-only">{legend}</legend>
            {#each items as item, i (item.name)}
                <input
                    type="radio"
                    name="{uid}-quote"
                    id="{uid}-{i}"
                    value={i}
                    checked={i === 0}
                    class="sr-only"
                />
                <label
                    for="{uid}-{i}"
                    data-tlxk="testimonials-switch-tab"
                    style:grid-row={i + 1}
                    class="flex w-fit cursor-pointer items-center rounded-sm py-1.5 font-heading text-xl/tight font-medium tracking-tight text-background/65 before:h-0.5 before:w-0 before:rounded-full before:bg-action hover:text-background motion-safe:transition-colors motion-safe:duration-500 motion-safe:before:transition-[width,margin] motion-safe:before:duration-700 motion-safe:before:ease-[cubic-bezier(0.22,1,0.36,1)] md:self-start [:checked+&]:text-background [:checked+&]:before:me-4 [:checked+&]:before:w-8 [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring"
                >
                    {item.name}
                </label>
                <figure
                    data-tlxk="testimonials-switch-panel"
                    class="invisible col-start-1 row-start-[calc(var(--n)+1)] flex flex-col justify-between gap-10 opacity-0 transition-[opacity,visibility] duration-200 max-md:mt-10 md:col-start-2 md:row-start-1 md:row-end-[calc(var(--n)+2)] md:min-h-80 [:checked+label+&]:visible [:checked+label+&]:opacity-100 [:checked+label+&]:delay-200 [:checked+label+&]:duration-600 motion-reduce:transition-none"
                >
                    <blockquote
                        class="font-heading text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)]/[1.18] font-medium tracking-tight text-pretty"
                    >
                        <p>{item.quote}</p>
                    </blockquote>
                    <figcaption
                        class="flex flex-wrap items-center gap-x-4 gap-y-2"
                    >
                        <span
                            aria-hidden="true"
                            class="grid size-12 place-items-center rounded-full bg-action text-sm leading-none font-semibold text-action-foreground"
                        >
                            {item.initials}
                        </span>
                        <span>
                            <span class="sr-only">
                                {item.name},
                            </span>{item.role}
                        </span>
                        {#if item.link}
                            <a
                                href={item.link.href}
                                class="rounded-sm font-medium underline decoration-background/40 underline-offset-4 transition-colors duration-300 outline-none hover:decoration-background focus-visible:ring-[3px] focus-visible:ring-ring"
                            >
                                {item.link.label}
                            </a>
                        {/if}
                    </figcaption>
                </figure>
            {/each}
        </fieldset>
    </div>
</section>
