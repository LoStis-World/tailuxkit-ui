<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes, HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ProfileNotificationsChannel = { value: string; label: string };

    export type ProfileNotificationsTopic = {
        value: string;
        label: string;
        text?: string;
        weekly?: number;
        always?: string[];
    };

    export type ProfileNotificationsProps = Omit<
        WithElementRef<HTMLAttributes<HTMLElement>>,
        'onsubmit' | 'onchange'
    > & {
        title?: string;
        description?: string;
        channels?: ProfileNotificationsChannel[];
        topics?: ProfileNotificationsTopic[];
        selected?: string[];
        name?: string;
        action?: string;
        method?: 'get' | 'post';
        onsubmit?: HTMLFormAttributes['onsubmit'];
        onchange?: (selected: string[]) => void;
        processing?: boolean;
        fields?: Snippet;
        topicLabel?: string;
        weeklyLabel?: string;
        allLabel?: (channel: string) => string;
        alwaysLabel?: string;
        saveLabel?: string | null;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { Checkbox } from '@/components/checkbox';
    import { Heading } from '@/components/heading';
    import { NumberTicker } from '@/components/number-ticker';

    let {
        ref = $bindable(null),
        title = 'Notifications',
        description = 'Pick what reaches you and where. The last row shows what that adds up to.',
        channels = [
            { value: 'email', label: 'Email' },
            { value: 'push', label: 'Phone' },
            { value: 'app', label: 'App' },
        ],
        topics = [
            {
                value: 'warnings',
                label: 'Warnings on your routes',
                text: 'Storm, landslide, closed path',
                weekly: 1,
                always: ['app'],
            },
            {
                value: 'replies',
                label: 'Replies',
                text: 'Someone answers a note of yours',
                weekly: 6,
            },
            {
                value: 'followers',
                label: 'New followers',
                weekly: 14,
            },
            {
                value: 'routes',
                label: 'New routes near you',
                text: 'Within 50 km of your place',
                weekly: 3,
            },
            {
                value: 'letter',
                label: 'The Sunday letter',
                text: 'One route, one photo',
                weekly: 1,
            },
        ],
        selected = $bindable([
            'warnings:push',
            'warnings:email',
            'replies:push',
            'replies:app',
            'followers:app',
            'letter:email',
        ]),
        name = 'notifications[]',
        action = '#',
        method = 'post',
        onsubmit,
        onchange,
        processing = false,
        fields,
        topicLabel = 'Topic',
        weeklyLabel = 'About per week',
        allLabel = (channel) => `All topics: ${channel}`,
        alwaysLabel = 'Always on',
        saveLabel = 'Save',
        class: className,
        ...restProps
    }: ProfileNotificationsProps = $props();

    const uid = $props.id();

    const keyOf = (topic: string, channel: string) => `${topic}:${channel}`;
    const fixed = (topic: ProfileNotificationsTopic, channel: string) =>
        topic.always?.includes(channel) ?? false;
    const isOn = (topic: ProfileNotificationsTopic, channel: string) =>
        fixed(topic, channel) || selected.includes(keyOf(topic.value, channel));
    const weekly = (channel: string) =>
        topics
            .filter((topic) => isOn(topic, channel))
            .reduce((total, topic) => total + (topic.weekly ?? 0), 0);

    function set(keys: string[], on: boolean) {
        selected = on
            ? [...new Set([...selected, ...keys])]
            : selected.filter((key) => !keys.includes(key));
        onchange?.(selected);
    }
</script>

<section
    bind:this={ref}
    data-tlxk="profile-notifications"
    aria-labelledby="{uid}-title"
    {...restProps}
    class={cn('@container mx-auto w-full max-w-3xl p-4 sm:p-6', className)}
>
    <Heading as="h2" id="{uid}-title" class="mb-0 text-2xl">{title}</Heading>
    {#if description}
        <p class="mt-1 text-pretty text-muted-foreground">{description}</p>
    {/if}

    <form {action} {method} {onsubmit} class="mt-5">
        {@render fields?.()}
        <div
            class="overflow-clip rounded-[calc(var(--radius)*1.8)] border bg-card text-card-foreground"
        >
            <table
                aria-labelledby="{uid}-title"
                class="w-full table-fixed [&_:is(td,th):not(:first-child)]:text-center"
            >
                <thead>
                    <tr class="border-b text-sm">
                        <th scope="col">
                            <span class="sr-only">{topicLabel}</span>
                        </th>
                        {#each channels as channel (channel.value)}
                            {const free = $derived(
                                topics.filter(
                                    (topic) => !fixed(topic, channel.value),
                                ),
                            )}
                            {const on = $derived(
                                free.filter((topic) =>
                                    isOn(topic, channel.value),
                                ).length,
                            )}
                            <th
                                scope="col"
                                class="w-16 p-0 font-medium @xl:w-28"
                            >
                                <label
                                    class="grid cursor-pointer justify-items-center gap-2 px-1 py-4 leading-tight"
                                >
                                    <span id="{uid}-{channel.value}">
                                        {channel.label}
                                    </span>
                                    <Checkbox
                                        aria-label={allLabel(channel.label)}
                                        disabled={!free.length}
                                        indeterminate={on > 0 &&
                                            on < free.length}
                                        bind:checked={
                                            () =>
                                                free.length > 0 &&
                                                on === free.length,
                                            (next) =>
                                                set(
                                                    free.map(({ value }) =>
                                                        keyOf(
                                                            value,
                                                            channel.value,
                                                        ),
                                                    ),
                                                    next,
                                                )
                                        }
                                    />
                                </label>
                            </th>
                        {/each}
                    </tr>
                </thead>
                <tbody>
                    {#each topics as topic (topic.value)}
                        <tr
                            data-tlxk="profile-notifications-topic"
                            class="border-b transition-colors hover:bg-muted/50"
                        >
                            <th
                                scope="row"
                                id="{uid}-{topic.value}"
                                class="px-4 py-3.5 text-start font-normal @xl:px-5"
                            >
                                <span class="font-medium">{topic.label}</span>
                                {#if topic.text}
                                    <span
                                        class="block text-sm text-pretty text-muted-foreground"
                                    >
                                        {topic.text}
                                    </span>
                                {/if}
                            </th>
                            {#each channels as channel (channel.value)}
                                <td class="p-0">
                                    {#if fixed(topic, channel.value)}
                                        <span
                                            title={alwaysLabel}
                                            class="grid place-items-center"
                                        >
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                stroke-width="2"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                                aria-hidden="true"
                                                class="size-4.5 text-muted-foreground"
                                            >
                                                <path
                                                    d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3"
                                                />
                                            </svg>
                                            <span class="sr-only">
                                                {alwaysLabel}
                                            </span>
                                        </span>
                                    {:else}
                                        <label
                                            class="grid min-h-14 cursor-pointer place-items-center"
                                        >
                                            <Checkbox
                                                {name}
                                                value={keyOf(
                                                    topic.value,
                                                    channel.value,
                                                )}
                                                aria-labelledby="{uid}-{topic.value} {uid}-{channel.value}"
                                                bind:checked={
                                                    () =>
                                                        isOn(
                                                            topic,
                                                            channel.value,
                                                        ),
                                                    (next) =>
                                                        set(
                                                            [
                                                                keyOf(
                                                                    topic.value,
                                                                    channel.value,
                                                                ),
                                                            ],
                                                            next,
                                                        )
                                                }
                                            />
                                        </label>
                                    {/if}
                                </td>
                            {/each}
                        </tr>
                    {/each}
                </tbody>
                {#if weeklyLabel}
                    <tfoot>
                        <tr class="bg-muted/60">
                            <th
                                scope="row"
                                class="px-4 py-4 text-start text-sm font-normal text-muted-foreground @xl:px-5"
                            >
                                {weeklyLabel}
                            </th>
                            {#each channels as channel (channel.value)}
                                <td class="font-heading text-xl font-semibold">
                                    <NumberTicker
                                        variant="roll"
                                        value={weekly(channel.value)}
                                    />
                                </td>
                            {/each}
                        </tr>
                    </tfoot>
                {/if}
            </table>
        </div>
        {#if saveLabel}
            <Button type="submit" disabled={processing} class="mt-5">
                {saveLabel}
            </Button>
        {/if}
    </form>
</section>
