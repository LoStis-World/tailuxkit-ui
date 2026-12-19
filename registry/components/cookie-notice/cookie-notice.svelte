<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { CookieConsent } from './consent.js';

    export type CookieCategory = {
        id: string;
        label: string;
        description: string;
        required?: boolean;
    };

    export type CookieNoticeProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        more?: Snippet;
        categories?: CookieCategory[];
        open?: boolean;
        storageKey?: string;
        acceptLabel?: string;
        rejectLabel?: string;
        chooseLabel?: string;
        saveLabel?: string;
        onconsent?: (consent: CookieConsent) => void;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { readConsent, saveConsent } from './consent.js';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        title = 'Cookies',
        description = 'We use a few cookies to keep the site running. With your permission we also count visits.',
        more,
        categories = [
            {
                id: 'necessary',
                label: 'Necessary',
                description: 'Sign-in, basket and your choice here.',
                required: true,
            },
            {
                id: 'statistics',
                label: 'Statistics',
                description: 'Which pages are read and for how long.',
            },
        ],
        open = $bindable(false),
        storageKey = 'cookie-consent',
        acceptLabel = 'Accept all',
        rejectLabel = 'Only necessary',
        chooseLabel = 'Choose',
        saveLabel = 'Save choice',
        onconsent,
        class: className,
        ...restProps
    }: CookieNoticeProps = $props();

    let stored = $state<CookieConsent | null>(null);

    function load() {
        const saved = readConsent(storageKey);

        stored = saved;

        if (saved) {
            onconsent?.(saved);
        } else {
            open = true;
        }
    }

    function decide(allowed: (category: CookieCategory) => boolean) {
        const consent = Object.fromEntries(
            categories.map((category) => [
                category.id,
                category.required || allowed(category),
            ]),
        );

        stored = consent;
        saveConsent(consent, storageKey);
        open = false;
        onconsent?.(consent);
    }

    function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
        event.preventDefault();

        const chosen = new FormData(event.currentTarget);

        decide((category) => chosen.has(category.id));
    }
</script>

<section
    bind:this={ref}
    {@attach load}
    aria-labelledby="{uid}-title"
    data-tlxk="cookie-notice"
    data-open={open ? '' : undefined}
    inert={!open}
    {...restProps}
    class={cn(
        'fixed bottom-4 left-4 z-50 w-[calc(100vw-2rem)] max-w-md translate-y-4 rounded-3xl border bg-popover p-6 text-popover-foreground opacity-0 shadow-2xl not-data-open:invisible data-open:translate-y-0 data-open:opacity-100 motion-safe:transition-[translate,opacity,visibility] motion-safe:duration-300 motion-safe:ease-out',
        className,
    )}
>
    <form onsubmit={submit}>
        <p id="{uid}-title" class="font-semibold">{title}</p>
        <p class="mt-1 text-sm text-pretty text-muted-foreground">
            {description}
            {@render more?.()}
        </p>
        <details class="group/choose mt-3 text-sm">
            <summary
                class="inline-flex cursor-pointer list-none items-center gap-1 rounded-sm font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden"
            >
                {chooseLabel}
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                    class="size-4 group-open/choose:rotate-180 motion-safe:transition-[rotate]"
                >
                    <path d="m6 10 6 6 6-6" />
                </svg>
            </summary>
            <div class="mt-3 grid gap-3">
                {#each categories as category (category.id)}
                    <label class="flex items-start gap-3">
                        <input
                            type="checkbox"
                            name={category.id}
                            checked={category.required ||
                                stored?.[category.id] === true}
                            disabled={category.required}
                            class="mt-0.5 size-4 shrink-0 accent-primary"
                        />
                        <span>
                            <span class="block font-medium">
                                {category.label}
                            </span>
                            <span class="block text-muted-foreground">
                                {category.description}
                            </span>
                        </span>
                    </label>
                {/each}
                <Button type="submit" variant="outline" size="sm">
                    {saveLabel}
                </Button>
            </div>
        </details>
        <div class="mt-5 grid gap-2 sm:grid-cols-2">
            <Button variant="secondary" onclick={() => decide(() => false)}>
                {rejectLabel}
            </Button>
            <Button variant="secondary" onclick={() => decide(() => true)}>
                {acceptLabel}
            </Button>
        </div>
    </form>
</section>
