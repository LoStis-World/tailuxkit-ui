<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { Editor } from '@tiptap/core';
    import type { EditorEmoji, EmojiGroup, EmojiItem } from './emoji.svelte.js';
    import type { WithElementRef } from '@/lib/utils.js';

    export type EditorEmojiProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>,
        HTMLDivElement
    > & {
        emoji: EditorEmoji;
        editor?: Editor;
        searchLabel?: string;
        toneLabel?: string;
        toneNames?: string[];
        categoriesLabel?: string;
        resultsLabel?: string;
        emptyText?: string;
        onpick?: (item: EmojiItem, event: MouseEvent) => void;
    };

    const groupIcons: Record<string, string> = {
        recent: '🕘',
        smileys: '😀',
        people: '👋',
        nature: '🌿',
        food: '🍔',
        travel: '✈️',
        activities: '⚽',
        objects: '💡',
        symbols: '❤️',
        flags: '🏳️',
    };

    const toneColors = [
        '#ffc93a',
        '#f7dece',
        '#f3d2a2',
        '#d5ab88',
        '#af7e57',
        '#7c533e',
    ];
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Input } from '@/components/ui/input';
    import * as Tabs from '@/components/ui/tabs';

    let {
        ref = $bindable(null),
        emoji,
        editor,
        searchLabel = 'Search emoji',
        toneLabel = 'Skin tone',
        toneNames = [
            'Default',
            'Light',
            'Medium-light',
            'Medium',
            'Medium-dark',
            'Dark',
        ],
        categoriesLabel = 'Emoji categories',
        resultsLabel = 'Search results',
        emptyText = 'No emoji found.',
        onpick,
        class: className,
        ...restProps
    }: EditorEmojiProps = $props();

    let query = $state('');
    let category = $state<string>();
    let preview = $state<EmojiItem>();
    let current = $state<string>();

    const sections = $derived(
        [
            {
                id: 'recent',
                label: emoji.options.recentLabel,
                items: emoji.recent,
            },
            {
                id: 'custom',
                label: emoji.options.customLabel,
                items: emoji.custom,
            },
            ...emoji.groups,
        ].filter((section) => section.items.length),
    );

    const active = $derived(
        sections.find((section) => section.id === category) ??
            sections.find((section) => section.id === emoji.groups[0]?.id) ??
            sections[0],
    );

    const results = $derived({
        id: 'results',
        label: resultsLabel,
        items: query.trim() ? emoji.search(query, 200) : [],
    });

    const tabbable = $derived.by(() => {
        const items = query.trim() ? results.items : (active?.items ?? []);

        return items.some((item) => item.id === current)
            ? current
            : items[0]?.id;
    });

    function pick(event: MouseEvent, item: EmojiItem) {
        if (editor) {
            const chain =
                event.detail > 0 ? editor.chain().focus() : editor.chain();
            chain.insertEmoji(item).run();
        } else {
            emoji.use(item);
        }

        onpick?.(item, event);
    }

    function move(event: KeyboardEvent) {
        const from = event.target;

        if (
            !(from instanceof HTMLButtonElement) ||
            ![
                'ArrowLeft',
                'ArrowRight',
                'ArrowUp',
                'ArrowDown',
                'Home',
                'End',
            ].includes(event.key)
        ) {
            return;
        }

        const buttons = [
            ...(from.parentElement?.querySelectorAll<HTMLButtonElement>(
                ':scope > button',
            ) ?? []),
        ];
        const index = buttons.indexOf(from);
        let target: HTMLButtonElement | undefined;

        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            target = buttons[index + (event.key === 'ArrowRight' ? 1 : -1)];
        } else if (event.key === 'Home' || event.key === 'End') {
            target = event.key === 'Home' ? buttons[0] : buttons.at(-1);
        } else {
            const columns = buttons.filter(
                (button) => button.offsetTop === buttons[0].offsetTop,
            ).length;
            target =
                buttons[
                    index + (event.key === 'ArrowDown' ? columns : -columns)
                ];
        }

        if (target) {
            event.preventDefault();
            target.focus();
        }
    }
</script>

<div
    bind:this={ref}
    {...restProps}
    {@attach () => void emoji.load()}
    data-tlxk="editor-emoji"
    class={cn('flex flex-col gap-2', className)}
>
    <div class="flex flex-wrap items-center gap-3">
        <Input
            type="search"
            bind:value={query}
            placeholder={searchLabel}
            aria-label={searchLabel}
            class="h-8 max-w-64 flex-1"
        />
        <fieldset class="flex items-center gap-1">
            <legend class="sr-only">{toneLabel}</legend>
            {#each toneColors as color, tone (color)}
                <label
                    style:--tone={color}
                    class="grid size-6 cursor-pointer place-items-center rounded-full has-checked:ring-2 has-checked:ring-ring has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring"
                >
                    <input
                        type="radio"
                        name="{emoji.listboxId}-tone"
                        value={tone}
                        checked={emoji.tone === tone}
                        onchange={() => emoji.setTone(tone)}
                        class="sr-only"
                    />
                    <span
                        aria-hidden="true"
                        class="size-4 rounded-full bg-(--tone) ring-1 ring-foreground/15"
                    ></span>
                    <span class="sr-only">{toneNames[tone]}</span>
                </label>
            {/each}
        </fieldset>
    </div>

    {#snippet grid(section: EmojiGroup)}
        <div
            class="grid grid-cols-[repeat(auto-fill,minmax(2.25rem,1fr))] gap-0.5 p-0.5"
        >
            {#each section.items as item (item.id)}
                <button
                    type="button"
                    aria-label={item.name}
                    tabindex={item.id === tabbable ? 0 : -1}
                    onclick={(event) => pick(event, item)}
                    onkeydown={move}
                    onfocus={() => {
                        current = item.id;
                        preview = item;
                    }}
                    onpointerenter={() => (preview = item)}
                    class="grid aspect-square place-items-center rounded-md text-2xl leading-none hover:bg-muted focus-visible:bg-muted focus-visible:outline-2 focus-visible:outline-ring active:scale-90"
                >
                    {#if item.src}
                        <img
                            src={item.src}
                            alt=""
                            loading="lazy"
                            class="size-6"
                        />
                    {:else}
                        <span aria-hidden="true">{emoji.display(item)}</span>
                    {/if}
                </button>
            {/each}
        </div>
    {/snippet}

    {#if !emoji.loaded && !emoji.custom.length}
        <div
            aria-hidden="true"
            class="grid h-64 grid-cols-[repeat(auto-fill,minmax(2.25rem,1fr))] content-start gap-1 overflow-hidden p-0.5"
        >
            {#each { length: 24 }, i (i)}
                <span class="size-9 animate-pulse rounded-md bg-muted"></span>
            {/each}
        </div>
    {:else if query.trim()}
        <section
            aria-label={resultsLabel}
            class="h-64 overflow-y-auto overscroll-contain"
        >
            {#if results.items.length}
                {@render grid(results)}
            {:else}
                <p class="p-4 text-sm text-muted-foreground">{emptyText}</p>
            {/if}
        </section>
    {:else if active}
        <Tabs.Root
            value={active.id}
            onValueChange={(value) => (category = value)}
            class="gap-1"
        >
            <Tabs.List
                aria-label={categoriesLabel}
                class="w-full justify-start gap-0.5 overflow-x-auto overflow-y-hidden bg-transparent p-0 group-data-horizontal/tabs:h-auto"
            >
                {#each sections as section (section.id)}
                    <Tabs.Trigger
                        value={section.id}
                        aria-label={section.label}
                        title={section.label}
                        class="size-8 flex-none p-0 text-base grayscale-[0.6] hover:grayscale-0 data-[state=active]:bg-muted data-[state=active]:grayscale-0"
                    >
                        {#if section.id === 'custom' && section.items[0]?.src}
                            <img
                                src={section.items[0].src}
                                alt=""
                                class="size-4.5"
                            />
                        {:else}
                            <span aria-hidden="true">
                                {groupIcons[section.id] ?? '•'}
                            </span>
                        {/if}
                    </Tabs.Trigger>
                {/each}
            </Tabs.List>
            <Tabs.Content
                value={active.id}
                tabindex={-1}
                class="h-64 flex-none overflow-y-auto overscroll-contain"
            >
                <p
                    class="m-0 px-1 py-1.5 text-xs font-medium text-muted-foreground"
                >
                    {active.label}
                </p>
                {@render grid(active)}
            </Tabs.Content>
        </Tabs.Root>
    {/if}

    <div
        aria-hidden="true"
        class="flex h-9 items-center gap-2.5 border-t border-border pt-2 text-sm"
    >
        {#if preview}
            {#if preview.src}
                <img src={preview.src} alt="" class="size-6" />
            {:else}
                <span class="text-2xl leading-none">
                    {emoji.display(preview)}
                </span>
            {/if}
            <span class="truncate first-letter:uppercase">{preview.name}</span>
            <span class="ms-auto truncate text-muted-foreground">
                :{preview.shortcode}:
            </span>
        {/if}
    </div>
</div>
