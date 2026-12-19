<script lang="ts" module>
    import type { HTMLInputAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type TagInputProps = WithElementRef<
        Omit<
            HTMLInputAttributes,
            'type' | 'value' | 'children' | 'files' | 'list' | 'max'
        >,
        HTMLInputElement
    > & {
        value?: string[];
        max?: number;
        suggestions?: string[];
        normalize?: (tag: string) => string;
        validate?: (tag: string) => boolean;
        removeLabel?: (tag: string) => string;
        addedMessage?: (tag: string) => string;
        removedMessage?: (tag: string) => string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Badge } from '@/components/ui/badge';

    const uid = $props.id();

    let {
        ref = $bindable(null),
        value = $bindable([]),
        name,
        max = Infinity,
        suggestions = [],
        disabled = false,
        required = false,
        placeholder,
        normalize = (tag) => tag.trim(),
        validate = () => true,
        removeLabel = (tag) => `Remove ${tag}`,
        addedMessage = (tag) => `${tag} added`,
        removedMessage = (tag) => `${tag} removed`,
        onkeydown,
        onpaste,
        onblur,
        class: className,
        ...restProps
    }: TagInputProps = $props();

    let draft = $state('');
    let message = $state('');

    const full = $derived(value.length >= max);

    function add(text: string) {
        const rejected: string[] = [];

        for (const part of text.split(/[,\n\t]/)) {
            const tag = normalize(part);

            if (tag === '') {
                continue;
            }

            if (value.length >= max || !validate(tag)) {
                rejected.push(tag);
            } else if (
                !value.some(
                    (known) => known.toLowerCase() === tag.toLowerCase(),
                )
            ) {
                value = [...value, tag];
                message = addedMessage(tag);
            }
        }

        draft = rejected.join(', ');
    }

    function remove(tag: string) {
        value = value.filter((known) => known !== tag);
        message = removedMessage(tag);
        ref?.focus();
    }

    function handleKeydown(
        event: KeyboardEvent & { currentTarget: HTMLInputElement },
    ) {
        onkeydown?.(event);

        if (event.defaultPrevented || event.isComposing) {
            return;
        }

        if ((event.key === 'Enter' && draft.trim()) || event.key === ',') {
            event.preventDefault();
            add(draft);
        } else if (event.key === 'Backspace' && draft === '' && value.length) {
            remove(value[value.length - 1]);
        }
    }

    function handlePaste(
        event: ClipboardEvent & { currentTarget: HTMLInputElement },
    ) {
        onpaste?.(event);

        const text = event.clipboardData?.getData('text') ?? '';

        if (!event.defaultPrevented && /[,\n\t]/.test(text)) {
            event.preventDefault();
            add(`${draft}${text}`);
        }
    }

    function handleBlur(
        event: FocusEvent & { currentTarget: HTMLInputElement },
    ) {
        onblur?.(event);
        add(draft);
    }
</script>

<div
    data-tlxk="tag-input"
    data-disabled={disabled ? '' : undefined}
    class={cn(
        'flex min-h-9 w-full flex-wrap items-center gap-1.5 rounded-2xl border border-input bg-input/30 px-2 py-1.5 text-base transition-colors has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/50 has-[input[aria-invalid=true]]:border-destructive has-[input[aria-invalid=true]]:ring-[3px] has-[input[aria-invalid=true]]:ring-destructive/20 data-disabled:opacity-50 md:text-sm',
        className,
    )}
>
    {#if value.length}
        <ul role="list" class="contents">
            {#each value as tag (tag)}
                <li
                    data-tlxk="tag-input-tag"
                    class="max-w-full motion-safe:transition-[opacity,scale] motion-safe:duration-200 motion-safe:starting:scale-90 motion-safe:starting:opacity-0"
                >
                    <Badge
                        variant="secondary"
                        class="h-6 max-w-full gap-0.5 pe-0.5"
                    >
                        <span class="truncate">{tag}</span>
                        <button
                            type="button"
                            {disabled}
                            aria-label={removeLabel(tag)}
                            onclick={() => remove(tag)}
                            class="grid size-5 shrink-0 place-items-center rounded-full outline-none hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            <svg
                                viewBox="0 0 12 12"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                aria-hidden="true"
                                class="size-2.5"
                            >
                                <path d="m2.5 2.5 7 7m0-7-7 7" />
                            </svg>
                        </button>
                        {#if name}
                            <input
                                type="hidden"
                                {name}
                                value={tag}
                                {disabled}
                            />
                        {/if}
                    </Badge>
                </li>
            {/each}
        </ul>
    {/if}
    <input
        bind:this={ref}
        bind:value={draft}
        autocomplete="off"
        enterkeyhint="enter"
        {...restProps}
        type="text"
        {disabled}
        required={required && value.length === 0}
        readonly={full}
        placeholder={value.length ? undefined : placeholder}
        list={suggestions.length ? `${uid}-suggestions` : undefined}
        onkeydown={handleKeydown}
        onpaste={handlePaste}
        onblur={handleBlur}
        class="h-6 min-w-24 flex-1 bg-transparent px-1 outline-none placeholder:text-muted-foreground"
    />
    {#if suggestions.length}
        <datalist id="{uid}-suggestions">
            {#each suggestions.filter((entry) => !value.includes(entry)) as entry (entry)}
                <option value={entry}></option>
            {/each}
        </datalist>
    {/if}
    <span aria-live="polite" class="sr-only">{message}</span>
</div>
