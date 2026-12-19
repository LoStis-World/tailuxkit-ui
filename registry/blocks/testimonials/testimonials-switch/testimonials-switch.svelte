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
    class={cn('mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="rounded-[calc(var(--radius)*3)] bg-foreground px-6 py-14 text-center text-background sm:px-14 sm:py-20"
    >
        {#if eyebrow}
            <p class="mb-8 text-sm font-medium text-background/70">
                {eyebrow}
            </p>
        {/if}

        <fieldset
            style:grid-template-columns="1fr repeat({items.length}, auto) 1fr"
            class="grid gap-x-2"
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
                    style:grid-column={i + 2}
                    class="row-start-2 inline-flex cursor-pointer items-center gap-2 rounded-full border border-background/20 py-1 ps-1 pe-1 text-sm sm:pe-4 font-medium transition-colors hover:bg-background/10 [:checked+&]:border-transparent [:checked+&]:bg-background [:checked+&]:text-foreground [:focus-visible+&]:ring-[3px] [:focus-visible+&]:ring-ring/50"
                >
                    <span
                        aria-hidden="true"
                        class="grid size-7 place-items-center rounded-full bg-action text-[0.625rem] leading-none font-semibold text-action-foreground"
                    >
                        {item.initials}
                    </span>
                    <span class="max-sm:sr-only">{item.name}</span>
                </label>
                <figure
                    data-tlxk="testimonials-switch-panel"
                    class="invisible col-span-full col-start-1 row-start-1 mb-10 flex translate-y-1 flex-col items-center justify-center opacity-0 transition-[opacity,visibility,translate] duration-150 [contain:inline-size] [:checked+label+&]:visible [:checked+label+&]:translate-y-0 [:checked+label+&]:opacity-100 [:checked+label+&]:delay-150 [:checked+label+&]:duration-300 motion-reduce:translate-y-0"
                >
                    <blockquote
                        class="font-heading max-w-3xl text-2xl/snug font-medium text-balance sm:text-3xl/snug"
                    >
                        <p>“{item.quote}”</p>
                    </blockquote>
                    <figcaption
                        class="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-background/70"
                    >
                        <span>{item.name}, {item.role}</span>
                        {#if item.link}
                            <span aria-hidden="true">·</span>
                            <a
                                href={item.link.href}
                                class="rounded-sm font-medium text-background underline decoration-background/40 underline-offset-4 outline-none hover:decoration-background focus-visible:ring-[3px] focus-visible:ring-ring/50"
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
