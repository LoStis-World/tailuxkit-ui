<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type NewsletterPostcardProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit'
    > & {
        title?: string;
        description?: string;
        signature?: string;
        stamp?: Snippet;
        stampValue?: string;
        postmark?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        error?: string;
        processing?: boolean;
        name?: string;
        label?: string;
        placeholder?: string;
        submitLabel?: string;
        note?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import * as Field from '@/components/ui/field';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'Greetings from our kitchen',
        description = 'Every Friday we send three recipes, one shopping list and a photo of whatever went wrong. Tell us where to post it.',
        signature = 'The Weekend Table',
        stamp,
        stampValue = '3',
        postmark = 'Friday post',
        action = '#',
        method = 'post',
        onsubmit,
        error,
        processing = false,
        name = 'email',
        label = 'Your email address',
        placeholder = 'you@example.com',
        submitLabel = 'Post it to me',
        note = 'Unsubscribe with one click.',
        class: className,
        ...restProps
    }: NewsletterPostcardProps = $props();

    const uid = $props.id();
</script>

<section
    bind:this={ref}
    data-tlxk="newsletter-postcard"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24', className)}
>
    <div
        class="rounded-[var(--radius)] bg-[repeating-linear-gradient(-45deg,var(--primary)_0_1.25rem,var(--card)_0_2rem,color-mix(in_oklab,var(--foreground)_55%,var(--card))_0_3.25rem,var(--card)_0_4rem)] p-2.5 shadow-[0_2rem_4rem_-2rem_oklch(0_0_0/0.45)] transition-[rotate] duration-500 sm:p-3 md:-rotate-1 md:focus-within:rotate-0 md:hover:rotate-0 motion-reduce:transition-none"
    >
        <div
            class="grid rounded-[calc(var(--radius)*0.6)] bg-card text-card-foreground md:grid-cols-2"
        >
            <div class="flex flex-col p-6 sm:p-10">
                <Heading
                    id="{uid}-title"
                    as="h2"
                    class="mb-0 text-[clamp(1.75rem,1.4rem+1.5vw,2.75rem)]/[1.1] text-balance"
                >
                    {title}
                </Heading>
                {#if description}
                    <p class="mt-5 text-lg/relaxed text-pretty">
                        {description}
                    </p>
                {/if}
                {#if signature}
                    <p class="mt-auto pt-8 font-heading text-xl italic">
                        {signature}
                    </p>
                {/if}
            </div>

            <div
                class="flex flex-col border-t border-dashed p-6 sm:p-10 md:border-t-0 md:border-l md:border-solid"
            >
                <div aria-hidden="true" class="relative mb-10 flex justify-end">
                    <svg
                        viewBox="0 0 160 80"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.5"
                        class="absolute top-4 right-14 w-40 -rotate-6 opacity-45"
                    >
                        <circle cx="40" cy="40" r="34" />
                        <circle cx="40" cy="40" r="22" />
                        <path
                            d="M78 22q10-8 20 0t20 0 20 0 20 0M78 34q10-8 20 0t20 0 20 0 20 0M78 46q10-8 20 0t20 0 20 0 20 0M78 58q10-8 20 0t20 0 20 0 20 0"
                        />
                        {#if postmark}
                            <path
                                id="{uid}-mark"
                                d="M40 65.5a25.5 25.5 0 1 1 .1 0"
                                stroke="none"
                            />
                            <text
                                fill="currentColor"
                                stroke="none"
                                class="text-[7px] font-medium tracking-[0.18em] uppercase"
                            >
                                <textPath
                                    href="#{uid}-mark"
                                    startOffset="50%"
                                    text-anchor="middle"
                                >
                                    {postmark}
                                </textPath>
                            </text>
                        {/if}
                    </svg>
                    <div
                        class="grid h-30 w-24 place-items-center bg-[color-mix(in_oklab,var(--card),var(--foreground)_14%)] p-2.5 mask-[linear-gradient(#000_0_0),radial-gradient(circle_0.25rem,#0000_calc(100%-0.5px),#000)] [mask-position:center,-0.375rem_-0.375rem] [mask-repeat:no-repeat,repeat] [mask-size:calc(100%-0.5rem)_calc(100%-0.5rem),0.75rem_0.75rem]"
                    >
                        <div
                            class="grid size-full place-items-center bg-primary font-heading text-4xl font-semibold text-primary-foreground"
                        >
                            {#if stamp}
                                {@render stamp()}
                            {:else}
                                {stampValue}
                            {/if}
                        </div>
                    </div>
                </div>

                <form
                    {action}
                    {method}
                    {onsubmit}
                    class="mt-auto flex flex-col gap-5"
                >
                    <div>
                        <Label
                            for="{uid}-email"
                            class="text-sm text-muted-foreground"
                        >
                            {label}
                        </Label>
                        <Input
                            id="{uid}-email"
                            type="email"
                            {name}
                            {placeholder}
                            autocomplete="email"
                            required
                            aria-invalid={error ? 'true' : undefined}
                            aria-describedby={error
                                ? `${uid}-error`
                                : undefined}
                            class="h-11 rounded-none border-0 border-b border-input bg-transparent px-0 text-lg shadow-none focus-visible:border-ring focus-visible:ring-0 focus-visible:[box-shadow:0_1px_0_var(--ring)] md:text-lg dark:bg-transparent"
                        />
                        <Field.Error
                            id="{uid}-error"
                            errors={error ? [{ message: error }] : undefined}
                            class="mt-2"
                        />
                    </div>
                    <div aria-hidden="true" class="h-6 border-b"></div>
                    <div
                        class="flex flex-wrap items-center justify-between gap-3"
                    >
                        <Button type="submit" size="lg" disabled={processing}>
                            {submitLabel}
                        </Button>
                        {#if note}
                            <p class="text-xs text-muted-foreground">{note}</p>
                        {/if}
                    </div>
                </form>
            </div>
        </div>
    </div>
</section>
