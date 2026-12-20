<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { TerminalProps } from './index.js';

    let {
        ref = $bindable(null),
        lines,
        title = 'Terminal',
        prompt = '$',
        speed = 45,
        class: className,
        ...restProps
    }: TerminalProps = $props();

    let run = $state(0);

    const timed = $derived.by(() => {
        let at = 300;

        return lines.map((line) => {
            const chars = line.text.length;
            const delay = at;
            const duration = line.kind === 'command' ? chars * speed : 150;

            at += duration + (line.kind === 'command' ? 350 : 120);

            return { ...line, chars, delay, duration };
        });
    });
</script>

<figure
    bind:this={ref}
    data-tlxk="terminal"
    {...restProps}
    class={cn(
        'overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm',
        className,
    )}
>
    <figcaption
        class="flex items-center gap-3 border-b px-4 py-2.5 text-xs text-muted-foreground"
    >
        <span
            aria-hidden="true"
            class="relative mr-8 size-2.5 shrink-0 rounded-full bg-foreground/20 before:absolute before:left-4 before:size-full before:rounded-full before:bg-inherit after:absolute after:left-8 after:size-full after:rounded-full after:bg-inherit"
        ></span>
        <span class="flex-1 truncate">{title}</span>
        <button
            type="button"
            aria-label="Replay"
            class="-m-1.5 grid size-7 place-items-center rounded-md outline-none hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            onclick={() => run++}
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-3.5"
                aria-hidden="true"
            >
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
            </svg>
        </button>
    </figcaption>
    {#key run}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <div
            role="region"
            aria-label={title}
            tabindex="0"
            class="overflow-x-auto p-4 font-mono text-[0.8125rem]/6 outline-none after:inline-block after:h-[1.1em] after:w-[0.6ch] after:translate-y-[0.15em] after:bg-foreground/70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset motion-safe:after:animate-pulse motion-safe:after:[animation-iteration-count:2]"
        >
            {#each timed as line, i (i)}
                <div
                    style:--terminal-chars={line.chars}
                    style:--terminal-delay="{line.delay}ms"
                    style:--terminal-duration="{line.duration}ms"
                    class={line.kind === 'command'
                        ? 'flex gap-[1ch] whitespace-pre'
                        : 'whitespace-pre-wrap text-muted-foreground transition-opacity delay-(--terminal-delay) duration-(--terminal-duration) starting:opacity-0 motion-reduce:transition-none'}
                >
                    {#if line.kind === 'command'}
                        <span
                            aria-hidden="true"
                            class="text-primary select-none"
                        >
                            {prompt}
                        </span>
                        <span
                            class="inline-block max-w-[calc(var(--terminal-chars)*1ch)] overflow-hidden align-bottom transition-[max-width] delay-(--terminal-delay) duration-(--terminal-duration) ease-[steps(var(--terminal-chars))] starting:max-w-0 motion-reduce:transition-none"
                        >
                            {line.text}
                        </span>
                    {:else}
                        {line.text}
                    {/if}
                </div>
            {/each}
        </div>
    {/key}
</figure>
