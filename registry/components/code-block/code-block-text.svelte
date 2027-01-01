<script lang="ts" module>
    export type HighlightedCode = {
        readonly html: string;
        readonly code: string;
        readonly lang: string;
    };

    export type CodeBlockTextProps = {
        code: HighlightedCode | string;
        lineNumbers?: boolean;
        startLine?: number;
        wrap?: boolean;
        focus?: string;
        class?: string;
    };
</script>

<script lang="ts">
    import type { Attachment } from 'svelte/attachments';

    let {
        code,
        lineNumbers = false,
        startLine = 1,
        wrap = false,
        focus = '',
        class: className,
    }: CodeBlockTextProps = $props();

    const follow: Attachment<HTMLElement> = (root) => {
        const [from, to = from] = (focus.match(/\d+/g) ?? []).map(Number);
        const lines = [...root.querySelectorAll<HTMLElement>('.line')];
        const first = lines[from - startLine];
        const last = lines[Math.max(from, to) - startLine] ?? lines.at(-1);

        root.toggleAttribute('data-focus', Boolean(first));
        lines.forEach((line, i) =>
            line.toggleAttribute(
                'data-dim',
                Boolean(first) &&
                    (i < from - startLine ||
                        i > Math.max(from, to) - startLine),
            ),
        );

        if (!first || !last) {
            return;
        }

        const box = first.closest<HTMLElement>('pre');
        const place = () => {
            const top = first.offsetTop;
            const height = last.offsetTop + last.offsetHeight - top;

            root.style.setProperty('--focus-top', `${top}px`);
            root.style.setProperty('--focus-height', `${height}px`);
            box?.scrollTo({
                top: top + height / 2 - box.clientHeight / 2,
                behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
                    ? 'instant'
                    : 'smooth',
            });
        };
        const resize = new ResizeObserver(place);

        resize.observe(root);

        return () => resize.disconnect();
    };
</script>

<div
    data-tlxk="code-block-text"
    data-line-numbers={lineNumbers || undefined}
    data-wrap={wrap || undefined}
    style:counter-reset={lineNumbers ? `line ${startLine - 1}` : undefined}
    class={className}
    {@attach follow}
>
    {#if typeof code === 'string'}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <pre class="shiki" tabindex="0"><code
                >{#each code.trimEnd().split('\n') as line, i (i)}{i > 0
                        ? '\n'
                        : ''}<span class="line">{line}</span>{/each}</code
            ></pre>
    {:else}
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- build-time Shiki output -->
        {@html code.html}
    {/if}
</div>
