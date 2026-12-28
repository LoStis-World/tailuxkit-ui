<script lang="ts" module>
    import { cn } from '@/lib/utils.js';

    export type HighlightedCode = {
        readonly html: string;
        readonly code: string;
        readonly lang: string;
    };

    export type CodeBlockProps = {
        code: HighlightedCode;
        title?: string;
        lineNumbers?: boolean;
        startLine?: number;
        wrap?: boolean;
        class?: string;
    };
</script>

<script lang="ts">
    import { copyToClipboard } from '@/lib/copy-to-clipboard.js';

    let {
        code,
        title,
        lineNumbers = false,
        startLine = 1,
        wrap = false,
        class: className,
    }: CodeBlockProps = $props();

    let copied = $state(false);
    let resetTimer: ReturnType<typeof setTimeout> | undefined;

    function copy(): void {
        copyToClipboard(code.code, () => {
            copied = true;
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => (copied = false), 2000);
        });
    }
</script>

<figure
    data-tlxk="code-block"
    data-line-numbers={lineNumbers || undefined}
    data-wrap={wrap || undefined}
    style:counter-reset={lineNumbers ? `line ${startLine - 1}` : undefined}
    class={cn(
        'group relative overflow-hidden rounded-xl border bg-card',
        className,
    )}
>
    {#if title}
        <figcaption
            class="flex items-center justify-between gap-2 border-b py-1.5 pr-2 pl-4 font-mono text-xs text-muted-foreground"
        >
            <span class="truncate">{title}</span>
            {@render copyButton('')}
        </figcaption>
    {:else}
        {@render copyButton(
            'absolute top-2.5 right-2.5 z-10 border bg-background/70 backdrop-blur pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 focus-visible:opacity-100',
        )}
    {/if}

    <!-- eslint-disable-next-line svelte/no-at-html-tags -- build-time Shiki output -->
    {@html code.html}
</figure>

{#snippet copyButton(placement: string)}
    <button
        type="button"
        onclick={copy}
        aria-label={copied ? 'Copied' : 'Copy code'}
        class={cn(
            'grid size-7 shrink-0 place-items-center rounded-md transition-[opacity,color,background-color]',
            copied
                ? 'text-primary'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            placement,
        )}
    >
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class={cn(
                'col-start-1 row-start-1 size-3.5 transition-[opacity,scale,filter] duration-[calc(200ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
                !copied && 'scale-50 opacity-0 blur-[2px]',
            )}
        >
            <path d="M20 6 9 17l-5-5" />
        </svg>
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            class={cn(
                'col-start-1 row-start-1 size-3.5 transition-[opacity,scale,filter] duration-[calc(200ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none',
                copied && 'scale-50 opacity-0 blur-[2px]',
            )}
        >
            <rect x="9" y="9" width="12" height="12" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
    </button>
{/snippet}
