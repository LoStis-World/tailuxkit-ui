<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ContactMailProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        email?: string;
        note?: string;
        phone?: string;
        links?: { label: string; href: string }[];
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        eyebrow = 'Say hello',
        email = 'hello@example.com',
        note = 'We read every message and answer within one working day.',
        phone = '+1 555 0100',
        links = [
            { label: 'LinkedIn', href: '#' },
            { label: 'Instagram', href: '#' },
            { label: 'Dribbble', href: '#' },
        ],
        class: className,
        ...restProps
    }: ContactMailProps = $props();
</script>

<section
    bind:this={ref}
    data-tlxk="contact-mail"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32', className)}
>
    <Heading as="h2" class="mb-6 text-base font-medium text-muted-foreground">
        {eyebrow}
    </Heading>
    <a
        href="mailto:{email}"
        class="group inline-flex max-w-full items-center gap-4 rounded-md font-heading text-3xl font-semibold tracking-tight [overflow-wrap:anywhere] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:text-6xl lg:text-8xl"
    >
        <span
            class="bg-[linear-gradient(currentColor,currentColor)] bg-size-[0%_0.06em] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-500 group-hover:bg-size-[100%_0.06em] group-focus-visible:bg-size-[100%_0.06em] motion-reduce:transition-none"
        >
            {email}
        </span>
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="size-[0.6em] shrink-0 text-primary transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transition-none"
        >
            <path d="M7 17 17 7M8 7h9v9" />
        </svg>
    </a>
    <div class="mt-12 grid gap-8 border-t pt-8 sm:grid-cols-3">
        {#if note}
            <p class="text-pretty text-muted-foreground">{note}</p>
        {/if}
        {#if phone}
            <a
                href="tel:{phone.replace(/\s+/g, '')}"
                class="w-fit rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:justify-self-center"
            >
                {phone}
            </a>
        {/if}
        {#if links.length}
            <ul
                role="list"
                class="flex flex-wrap gap-x-5 gap-y-2 sm:justify-end"
            >
                {#each links as link (link.href + link.label)}
                    <li>
                        <a
                            href={link.href}
                            class="rounded-sm font-medium underline-offset-4 outline-none hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            {link.label}
                        </a>
                    </li>
                {/each}
            </ul>
        {/if}
    </div>
</section>
