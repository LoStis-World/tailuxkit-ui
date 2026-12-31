<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type CtaAppStore = {
        label: string;
        store: 'apple' | 'google';
        href: string;
    };

    export type CtaAppProps = WithElementRef<HTMLAttributes<HTMLElement>> & {
        title?: string;
        description?: string;
        stores?: CtaAppStore[];
        rating?: string;
        card?: { word: string; translation: string; hint: string };
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Five minutes of Spanish on the bus',
        description = 'Short lessons that fit between two stops, and they keep working without a signal.',
        stores = [
            { label: 'App Store', store: 'apple', href: '#' },
            { label: 'Google Play', store: 'google', href: '#' },
        ],
        rating = '4.8 from 52,000 reviews',
        card = {
            word: 'la parada',
            translation: 'the bus stop',
            hint: 'Card 3 of 12',
        },
        class: className,
        ...restProps
    }: CtaAppProps = $props();

    const icons = {
        apple: 'M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1ZM13.9 4.9c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5Z',
        google: 'M4 2.5v19l10.2-9.5L4 2.5Zm11.6 10.8L6.2 22l11.6-6.6-2.2-2.1Zm0-2.6 2.2-2.1L6.2 2l9.4 8.7Zm3.5.6-2.4 2.2 2.4 2.2 2.9-1.6c.8-.5.8-1.2 0-1.6l-2.9-1.2Z',
    };
</script>

<section
    bind:this={ref}
    data-tlxk="cta-app"
    {...restProps}
    class={cn(
        'view-track mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24',
        className,
    )}
>
    <div
        class="grid items-center gap-10 overflow-clip rounded-[calc(var(--radius)*3)] bg-foreground px-6 pt-10 text-background sm:px-14 sm:pt-14 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:pt-0"
    >
        <div class="md:py-20">
            <Heading display as="h2" class="mb-0 text-balance text-current">
                {title}
            </Heading>
            {#if description}
                <p class="mt-6 max-w-md text-pretty opacity-75">
                    {description}
                </p>
            {/if}
            <ul role="list" class="mt-9 flex flex-wrap gap-2 sm:gap-3">
                {#each stores as store (store.href + store.label)}
                    <li>
                        <a
                            href={store.href}
                            class="flex items-center h-14 gap-3 rounded-2xl bg-background px-4 font-semibold text-foreground transition-colors duration-300 outline-none hover:bg-background/85 focus-visible:ring-[3px] focus-visible:ring-background/60"
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                class="size-6 fill-current"
                            >
                                <path d={icons[store.store]} />
                            </svg>
                            {store.label}
                        </a>
                    </li>
                {/each}
            </ul>
            {#if rating}
                <p class="mt-5 text-sm opacity-75">
                    <span aria-hidden="true" class="me-1.5 tracking-widest">
                        ★★★★★
                    </span>{rating}
                </p>
            {/if}
        </div>
        <div aria-hidden="true" class="mx-auto w-64 self-end sm:w-80 md:pt-16">
            <div
                class="view-steps [--move-from:0_60%] [--move-to:0_0] [--view-ease:cubic-bezier(0.3,0.3,0.3,1)] [--view-edge:cover] [--view-from:0.2] [--view-steps:view-move] [--view-to:0.47] rounded-t-[2.5rem] border-8 border-b-0 border-background/15 bg-background p-4 pb-10 text-foreground"
            >
                <div
                    class="mx-auto mb-6 h-1.5 w-16 rounded-full bg-foreground/15"
                ></div>
                <p class="text-xs text-muted-foreground">{card?.hint}</p>
                <div
                    class="relative isolate mt-3 flex min-h-44 flex-col justify-end rounded-2xl bg-primary p-5 text-primary-foreground before:absolute before:inset-x-3 before:-bottom-2 before:-z-1 before:h-10 before:rounded-2xl before:bg-primary/45 after:absolute after:inset-x-6 after:-bottom-4 after:-z-2 after:h-10 after:rounded-2xl after:bg-primary/20"
                >
                    <p class="text-3xl font-semibold tracking-tight">
                        {card?.word}
                    </p>
                    <p class="mt-1 text-sm opacity-80">{card?.translation}</p>
                </div>
                <div
                    class="mt-8 grid grid-cols-2 gap-2 text-center text-sm font-medium"
                >
                    <span class="rounded-xl border py-2.5">Again</span>
                    <span
                        class="rounded-xl bg-foreground py-2.5 text-background"
                    >
                        Got it
                    </span>
                </div>
                <div
                    class="mt-4 h-1.5 overflow-clip rounded-full bg-foreground/10 before:block before:h-full before:w-1/4 before:rounded-full before:bg-primary"
                ></div>
            </div>
        </div>
    </div>
</section>
