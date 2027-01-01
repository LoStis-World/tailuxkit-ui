<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProfilePrivacyLevel = {
        value: string;
        label: string;
        viewer: string;
    };

    export type ProfilePrivacyItem = {
        key: string;
        label: string;
        text?: string;
        content: string;
    };

    export type ProfilePrivacyProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit' | 'onchange'
    > & {
        title?: string;
        description?: string;
        name?: string;
        levels?: ProfilePrivacyLevel[];
        items?: ProfilePrivacyItem[];
        values?: Record<string, string>;
        fieldName?: (key: string) => string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        onchange?: (values: Record<string, string>) => void;
        processing?: boolean;
        fields?: Snippet;
        previewLabel?: string;
        hiddenLabel?: (count: number) => string;
        saveLabel?: string | null;
    };
</script>

<script lang="ts">
    import { getInitials } from '@/lib/get-initials.js';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Heading } from '@/components/heading';
    import { SegmentedControl } from '@/components/segmented-control';

    let {
        ref = $bindable(null),
        title = 'Who sees what',
        description = 'Choose for each part of your profile. The card shows the result for the person you pick.',
        name = 'Runa Holm',
        levels = [
            { value: 'everyone', label: 'Everyone', viewer: 'A stranger' },
            { value: 'followers', label: 'Followers', viewer: 'A follower' },
            { value: 'me', label: 'Only me', viewer: 'You' },
        ],
        items = [
            {
                key: 'place',
                label: 'Place',
                content: 'Hamnøy, Norway',
            },
            {
                key: 'routes',
                label: 'Routes',
                content: '48 routes',
            },
            {
                key: 'now',
                label: 'Current walk',
                text: 'Where you are while you are out',
                content: 'Out now, Bunes at low tide',
            },
            {
                key: 'days',
                label: 'Calendar of walks',
                content: '234 days outside this year',
            },
            {
                key: 'email',
                label: 'Email',
                content: 'runa@example.com',
            },
        ],
        values = $bindable({
            place: 'everyone',
            routes: 'everyone',
            now: 'followers',
            days: 'followers',
            email: 'me',
        }),
        fieldName = (key) => `visibility[${key}]`,
        action = '#',
        method = 'post',
        onsubmit,
        onchange,
        processing = false,
        fields,
        previewLabel = 'Seen by',
        hiddenLabel = (count) =>
            count === 0
                ? 'Nothing is hidden'
                : `${count} ${count === 1 ? 'part is' : 'parts are'} hidden`,
        saveLabel = 'Save',
        class: className,
        ...restProps
    }: ProfilePrivacyProps = $props();

    const uid = $props.id();

    let viewer = $derived(levels[0]?.value);

    const rank = (value: string) =>
        levels.findIndex((level) => level.value === value);
    const levelOf = (key: string) =>
        rank(values[key]) < 0 ? levels[levels.length - 1]?.value : values[key];
    const visible = $derived(
        items.filter(({ key }) => rank(levelOf(key)) <= rank(viewer)),
    );

    function set(key: string, level: string) {
        values = { ...values, [key]: level };
        onchange?.(values);
    }
</script>

<section
    bind:this={ref}
    data-tlxk="profile-privacy"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-5xl p-4 sm:p-6', className)}
>
    <Heading as="h2" id="{uid}-title" class="mb-0 text-2xl">{title}</Heading>
    {#if description}
        <p class="mt-1 text-pretty text-muted-foreground">{description}</p>
    {/if}

    <div
        class="mt-6 grid gap-x-12 gap-y-10 @3xl:grid-cols-[minmax(0,1fr)_20rem] @3xl:items-start"
    >
        <form {action} {method} {onsubmit}>
            {@render fields?.()}
            <ul role="list" class="grid gap-6">
                {#each items as item (item.key)}
                    <li
                        class="grid gap-2 @lg:flex @lg:items-center @lg:justify-between @lg:gap-6"
                    >
                        <p>
                            <span class="font-medium">{item.label}</span>
                            {#if item.text}
                                <span
                                    class="block text-sm text-muted-foreground"
                                >
                                    {item.text}
                                </span>
                            {/if}
                        </p>
                        <SegmentedControl
                            label={item.label}
                            name={fieldName(item.key)}
                            options={levels}
                            bind:value={
                                () => levelOf(item.key),
                                (level) => level && set(item.key, level)
                            }
                        />
                    </li>
                {/each}
            </ul>
            {#if saveLabel}
                <Button type="submit" disabled={processing} class="mt-8">
                    {saveLabel}
                </Button>
            {/if}
        </form>

        <aside aria-label={previewLabel} class="@3xl:sticky @3xl:top-6">
            <SegmentedControl
                label={previewLabel}
                options={levels.map((level) => ({
                    value: level.value,
                    label: level.viewer,
                }))}
                bind:value={viewer}
                class="w-full [&_label]:px-2"
            />
            <div
                data-tlxk="profile-privacy-preview"
                class="mt-3 rounded-[calc(var(--radius)*1.8)] border bg-card p-6 text-card-foreground"
            >
                <span
                    aria-hidden="true"
                    class="grid size-16 place-items-center rounded-full bg-[oklch(0.86_0_0)] font-heading text-xl font-semibold text-black/60 dark:bg-[oklch(0.34_0_0)] dark:text-white/70"
                >
                    {getInitials(name)}
                </span>
                <p
                    class="mt-4 font-heading text-xl font-semibold tracking-tight wrap-anywhere"
                >
                    {name}
                </p>
                <ul role="list" class="mt-1">
                    {#each items as item (item.key)}
                        <li
                            data-hidden={visible.includes(item)
                                ? undefined
                                : ''}
                            class="grid grid-rows-[1fr] data-hidden:invisible data-hidden:grid-rows-[0fr] data-hidden:opacity-0 motion-safe:transition-[grid-template-rows,opacity,visibility] motion-safe:duration-[calc(300ms*var(--motion-tempo,1))] motion-safe:ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))]"
                        >
                            <span class="min-h-0 overflow-clip wrap-anywhere">
                                <span class="block pt-2">{item.content}</span>
                            </span>
                        </li>
                    {/each}
                </ul>
                <p
                    aria-live="polite"
                    class="mt-5 text-sm text-muted-foreground"
                >
                    {hiddenLabel(items.length - visible.length)}
                </p>
            </div>
        </aside>
    </div>
</section>
