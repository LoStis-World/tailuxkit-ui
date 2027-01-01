<script lang="ts" module>
    import type { PictureSource } from '@/components/picture';
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { HighlightedCode } from '@/components/code-block';

    export type ContentResultProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        eyebrow?: string;
        title?: string;
        description?: string;
        file?: string;
        code?: HighlightedCode | string;
        image?: PictureSource;
        imageAlt?: string;
        result?: Snippet;
        codeLabel?: string;
        resultLabel?: string;
        sliderLabel?: string;
        copyLabel?: string;
        copiedLabel?: string;
    };
</script>

<script lang="ts">
    import { copyToClipboard } from '@/lib/copy-to-clipboard.js';
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { CodeBlockText } from '@/components/code-block';
    import { CompareSlider } from '@/components/compare-slider';
    import { Heading } from '@/components/heading';
    import { Picture } from '@/components/picture';

    let {
        ref = $bindable(null),
        eyebrow = 'The Ebb widget',
        title = 'Paste this, get that',
        description = 'Drag the line to the left and the markup turns into the card your visitors see.',
        file = 'tide-card.html',
        code = `<article class="tide-card">
    <p>High water at Hvaler</p>
    <strong>14:52</strong>

    <meter min="0" max="3" value="2.1">
        2.1 m
    </meter>

    <dl>
        <dt>Height</dt>
        <dd>2.1 m</dd>
        <dt>Next low</dt>
        <dd>21:07</dd>
    </dl>
</article>`,
        image,
        imageAlt = '',
        result,
        codeLabel = 'Code',
        resultLabel = 'Result',
        sliderLabel = 'Compare the code with its result',
        copyLabel = 'Copy',
        copiedLabel = 'Copied',
        class: className,
        ...restProps
    }: ContentResultProps = $props();

    const source = $derived(typeof code === 'string' ? code : code.code);

    let copied = $state(false);
    let timer: ReturnType<typeof setTimeout> | undefined;

    function copy(): void {
        copyToClipboard(source, () => {
            copied = true;
            clearTimeout(timer);
            timer = setTimeout(() => (copied = false), 2000);
        });
    }
</script>

<section
    bind:this={ref}
    data-tlxk="content-result"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-2xl">
        {#if eyebrow}
            <p class="mb-4 text-sm font-medium text-primary">{eyebrow}</p>
        {/if}
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">
                {description}
            </p>
        {/if}
    </div>

    <figure
        data-tlxk="content-result-frame"
        class="mt-12 overflow-clip rounded-[calc(var(--radius)*1.75)] border bg-card text-card-foreground shadow-xl shadow-black/5 dark:shadow-black/40 sm:mt-16"
    >
        <figcaption
            class="flex items-center justify-between gap-4 border-b py-2 ps-5 pe-2 font-mono text-sm text-muted-foreground"
        >
            <span class="truncate">{file}</span>
            <Button variant="ghost" size="sm" class="font-sans" onclick={copy}>
                <span aria-live="polite">
                    {copied ? copiedLabel : copyLabel}
                </span>
            </Button>
        </figcaption>
        <CompareSlider
            value={56}
            label={sliderLabel}
            beforeLabel={codeLabel}
            afterLabel={resultLabel}
            edge="wave"
            style="--lines: {source.trimEnd().split('\n').length}"
            class="aspect-auto h-[max(26rem,calc(var(--lines)*1.75rem+7rem))] rounded-none"
        >
            {#snippet before()}
                <CodeBlockText
                    {code}
                    class="grid content-center bg-card sm:px-6 [&_pre]:overflow-clip"
                />
            {/snippet}
            {#snippet after()}
                {#if result}
                    <div class="grid place-items-center">
                        {@render result()}
                    </div>
                {:else if image}
                    <Picture
                        src={image}
                        alt={imageAlt}
                        sizes="(min-width: 72rem) 69rem, 100vw"
                    />
                {:else}
                    <div
                        class="grid place-items-center bg-primary/10 ps-[20%] pe-6"
                    >
                        <div
                            class="w-full max-w-72 rounded-[calc(var(--radius)*1.75)] bg-card p-6 shadow-2xl shadow-black/10 dark:shadow-black/40"
                        >
                            <p class="text-sm text-muted-foreground">
                                High water at Hvaler
                            </p>
                            <p
                                class="mt-1 font-heading text-5xl font-semibold tracking-tight tabular-nums"
                            >
                                14:52
                            </p>
                            <p
                                class="mt-6 h-2 overflow-clip rounded-full bg-muted before:block before:h-full before:w-[70%] before:rounded-full before:bg-primary"
                            ></p>
                            <dl class="mt-6 grid grid-cols-2 gap-y-1 text-sm">
                                <dt class="text-muted-foreground">Height</dt>
                                <dd class="text-end font-medium tabular-nums">
                                    2.1 m
                                </dd>
                                <dt class="text-muted-foreground">Next low</dt>
                                <dd class="text-end font-medium tabular-nums">
                                    21:07
                                </dd>
                            </dl>
                        </div>
                    </div>
                {/if}
            {/snippet}
        </CompareSlider>
    </figure>
</section>
