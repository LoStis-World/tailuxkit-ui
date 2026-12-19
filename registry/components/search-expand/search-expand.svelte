<script lang="ts" module>
    import type { HTMLFormAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type SearchExpandProps = WithElementRef<HTMLFormAttributes> & {
        value?: string;
        name?: string;
        label?: string;
        placeholder?: string;
        side?: 'start' | 'end';
    };
</script>

<script lang="ts">
    import { Input } from '@/components/ui/input';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        value = $bindable(''),
        name = 'q',
        label = 'Search',
        placeholder = 'Search',
        side = 'end',
        class: className,
        ...restProps
    }: SearchExpandProps = $props();

    const id = $props.id();
</script>

<form
    bind:this={ref}
    role="search"
    data-tlxk="search-expand"
    data-side={side}
    {...restProps}
    class={cn('group/search relative flex w-64 max-w-full', className)}
>
    <Input
        {id}
        type="search"
        {name}
        {placeholder}
        bind:value
        data-tlxk="search-expand-field"
        class="peer cursor-pointer pl-9 transition-[clip-path,background-color,border-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [clip-path:inset(0_calc(100%_-_2.25rem)_0_0_round_999px)] placeholder:opacity-0 group-data-[side=start]/search:pr-9 group-data-[side=start]/search:pl-3 group-data-[side=start]/search:[clip-path:inset(0_0_0_calc(100%_-_2.25rem)_round_999px)] not-placeholder-shown:[clip-path:inset(-4px_round_999px)] focus:cursor-text focus:[clip-path:inset(-4px_round_999px)] focus:placeholder:opacity-100 group-data-[side=start]/search:not-placeholder-shown:[clip-path:inset(-4px_round_999px)] group-data-[side=start]/search:focus:[clip-path:inset(-4px_round_999px)] motion-reduce:transition-none [&::-webkit-search-cancel-button]:cursor-pointer"
    />
    <label
        for={id}
        data-tlxk="search-expand-trigger"
        class="absolute inset-y-0 left-0 grid aspect-square cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors peer-hover:text-foreground peer-focus:pointer-events-none peer-focus:text-foreground peer-not-placeholder-shown:pointer-events-none group-data-[side=start]/search:right-0 group-data-[side=start]/search:left-auto"
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class="size-4"
        >
            <circle cx="11" cy="11" r="6.5" />
            <path d="m20 20-4.2-4.2" />
        </svg>
        <span class="sr-only">{label}</span>
    </label>
</form>
