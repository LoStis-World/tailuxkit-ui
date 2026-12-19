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
    class={cn('mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="grid items-center gap-10 overflow-clip rounded-[calc(var(--radius)*3)] bg-foreground px-6 pt-10 text-background sm:px-12 sm:pt-14 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:pt-0"
    >
        <div class="md:py-14">
            <Heading as="h2" class="mb-0 text-balance text-current">
                {title}
            </Heading>
            {#if description}
                <p class="mt-4 text-lg text-pretty opacity-75">{description}</p>
            {/if}
            <ul role="list" class="mt-8 flex flex-wrap gap-3">
                {#each stores as store (store.href + store.label)}
                    <li>
                        <a
                            href={store.href}
                            class="flex items-center gap-2.5 rounded-xl bg-background px-4 py-2.5 text-sm font-semibold text-foreground outline-none hover:bg-background/90 focus-visible:ring-[3px] focus-visible:ring-background/60"
                        >
                            <svg
                                aria-hidden="true"
                                viewBox="0 0 24 24"
                                class="size-5 fill-current"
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
        <div aria-hidden="true" class="mx-auto w-60 self-end">
            <div
                class="rounded-t-[2.5rem] border-8 border-b-0 border-background/15 bg-background p-4 pb-10 text-foreground"
            >
                <div
                    class="mx-auto mb-6 h-1.5 w-16 rounded-full bg-foreground/15"
                ></div>
                <p class="text-xs text-muted-foreground">{card?.hint}</p>
                <div
                    class="mt-3 rounded-2xl bg-primary p-5 text-primary-foreground"
                >
                    <p class="text-2xl font-semibold tracking-tight">
                        {card?.word}
                    </p>
                    <p class="mt-1 text-sm opacity-80">{card?.translation}</p>
                </div>
                <div
                    class="mt-4 grid grid-cols-2 gap-2 text-center text-xs font-medium"
                >
                    <span class="rounded-xl border py-2">Again</span>
                    <span class="rounded-xl bg-foreground py-2 text-background">
                        Got it
                    </span>
                </div>
                <div
                    class="mt-4 h-1.5 overflow-clip rounded-full bg-foreground/10"
                >
                    <div class="h-full w-1/4 rounded-full bg-primary"></div>
                </div>
            </div>
        </div>
    </div>
</section>
