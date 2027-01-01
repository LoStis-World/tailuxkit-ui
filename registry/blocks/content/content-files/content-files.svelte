<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';
    import type { HighlightedCode } from '@/components/code-block';

    export type ContentFilesFile = {
        path: string;
        code: HighlightedCode | string;
        text?: string;
    };

    export type ContentFilesProps = WithElementRef<
        HTMLAttributes<HTMLElement>
    > & {
        title?: string;
        description?: string;
        files?: ContentFilesFile[];
        active?: number;
        filesLabel?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { CodeBlock } from '@/components/code-block';
    import { Heading } from '@/components/heading';

    let {
        ref = $bindable(null),
        title = 'A tide board in three files',
        description = 'Hang an old tablet on the boathouse wall. This is everything it needs.',
        files = [
            {
                path: 'index.html',
                text: 'The page the tablet opens. It holds one list and stays readable while the numbers load.',
                code:
                    `<!doctype html>
<html lang="en">
    <title>Tides at Hvaler</title>
    <link rel="stylesheet" href="src/board.css">

    <ol id="board">
        <li>Asking the gauge</li>
    </ol>

    <script type="module" src="src/board.js"></` +
                    `script>
</html>`,
            },
            {
                path: 'src/board.js',
                text: 'Asks for the day, writes one line per tide and asks again every ten minutes.',
                code: `const board = document.querySelector('#board')

async function show() {
    const answer = await fetch('/api/tides?harbor=hvaler')
    const { tides } = await answer.json()

    board.replaceChildren(
        ...tides.map(({ time, height }) => {
            const line = document.createElement('li')
            line.textContent = time + '  ' + height + ' m'

            return line
        }),
    )
}

show()
setInterval(show, 10 * 60 * 1000)`,
            },
            {
                path: 'src/board.css',
                text: 'Large enough to read from a boat, and dark, so it does not blind anyone at night.',
                code: `body {
    background: #0b1b26;
    color: #e8f1f2;
}

#board {
    padding: 5vw;
    font-size: 9vw;
    font-variant-numeric: tabular-nums;
    list-style: none;
}`,
            },
        ],
        active = $bindable(0),
        filesLabel = 'Files',
        class: className,
        ...restProps
    }: ContentFilesProps = $props();

    const uid = $props.id();
    const folderOf = (path = '') => path.slice(0, path.lastIndexOf('/') + 1);
</script>

<section
    bind:this={ref}
    data-tlxk="content-files"
    {...restProps}
    class={cn('mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28', className)}
>
    <div class="max-w-2xl">
        <Heading as="h2" class="mb-0">{title}</Heading>
        {#if description}
            <p class="mt-4 text-pretty text-muted-foreground">{description}</p>
        {/if}
    </div>

    <div
        class="mt-12 grid grid-cols-1 overflow-clip rounded-[calc(var(--radius)*1.75)] border bg-card text-card-foreground shadow-xl shadow-black/5 sm:mt-16 lg:grid-cols-[17rem_minmax(0,1fr)] dark:shadow-black/40"
    >
        <fieldset
            class="min-w-0 bg-muted p-3 max-lg:flex max-lg:overflow-x-auto lg:p-4"
        >
            <legend class="sr-only">{filesLabel}</legend>
            {#each files as file, f (file.path)}
                {const folder = $derived(folderOf(file.path))}
                {#if folder && folder !== folderOf(files[f - 1]?.path)}
                    <p
                        aria-hidden="true"
                        class="px-3 pt-4 pb-1 font-mono text-sm text-muted-foreground max-lg:hidden"
                    >
                        {folder}
                    </p>
                {/if}
                <label
                    data-tlxk="content-files-name"
                    data-folder={folder ? '' : undefined}
                    class="flex shrink-0 cursor-pointer items-center rounded-[calc(var(--radius)*1.1)] px-3 py-2 font-mono text-sm text-muted-foreground transition-colors hover:text-foreground has-checked:bg-background has-checked:text-foreground has-checked:shadow-sm has-checked:shadow-black/5 has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50 lg:data-folder:ms-4"
                >
                    <input
                        type="radio"
                        name="{uid}-file"
                        value={f}
                        bind:group={active}
                        aria-label={file.path}
                        class="sr-only"
                    />
                    {file.path.slice(folder.length)}
                </label>
            {/each}
        </fieldset>

        <div class="grid grid-cols-1">
            {#each files as file, f (file.path)}
                <div
                    data-tlxk="content-files-file"
                    data-active={f === active ? '' : undefined}
                    class="invisible col-start-1 row-start-1 flex min-w-0 flex-col opacity-0 data-active:visible data-active:opacity-100 motion-safe:transition-[opacity,visibility] motion-safe:duration-[calc(250ms*var(--motion-tempo,1))]"
                >
                    {#if file.text}
                        <p class="max-w-prose p-5 text-pretty">{file.text}</p>
                    {/if}
                    <CodeBlock
                        code={file.code}
                        title={file.path}
                        lineNumbers
                        class="flex-1 rounded-none border-x-0 border-b-0 first:border-t-0"
                    />
                </div>
            {/each}
        </div>
    </div>
</section>
