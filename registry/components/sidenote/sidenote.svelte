<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { SidenoteProps } from './index.js';

    let {
        ref = $bindable(null),
        label = 'Note',
        class: className,
        children,
        ...restProps
    }: SidenoteProps = $props();

    const uid = $props.id();
    const id = `sidenote-${uid}`;
</script>

<span data-tlxk="sidenote" class="[counter-increment:sidenote]">
    <input
        {id}
        type="checkbox"
        class="peer sr-only @xl/sidenotes:hidden"
    /><label
        for={id}
        class="ms-0.5 cursor-pointer rounded-sm px-0.5 align-super text-[0.75em] leading-none font-semibold text-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring after:content-[counter(sidenote)] @xl/sidenotes:cursor-auto"
    >
        <span class="sr-only">{label}</span>
    </label><small
        bind:this={ref}
        data-tlxk="sidenote-note"
        {...restProps}
        class={cn(
            'my-3 hidden rounded-(--radius) bg-muted p-3 text-sm/relaxed text-muted-foreground peer-checked:block before:me-1 before:font-semibold before:text-primary before:content-[counter(sidenote)] @xl/sidenotes:float-right @xl/sidenotes:clear-right @xl/sidenotes:-me-[calc(var(--sidenote-width)+var(--sidenote-gap))] @xl/sidenotes:mt-1 @xl/sidenotes:mb-4 @xl/sidenotes:block @xl/sidenotes:w-(--sidenote-width) @xl/sidenotes:bg-transparent @xl/sidenotes:p-0',
            className,
        )}
    >
        {@render children?.()}
    </small>
</span>
