<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { FileTreeNode, FileTreeProps } from './index.js';

    let {
        ref = $bindable(null),
        items,
        class: className,
        ...restProps
    }: FileTreeProps = $props();
</script>

{#snippet list(nodes: FileTreeNode[])}
    {#each nodes as node (node.name)}
        <li>
            {#if node.children}
                <details
                    open={node.open}
                    class="details-content:h-0 details-content:overflow-clip details-content:transition-[height,content-visibility] details-content:transition-discrete details-content:duration-200 open:details-content:h-auto motion-reduce:details-content:transition-none"
                >
                    <summary
                        class="flex cursor-pointer list-none items-center gap-1.5 rounded-md px-1.5 py-1 outline-none select-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden"
                    >
                        <svg
                            viewBox="0 0 16 16"
                            aria-hidden="true"
                            class="size-3 shrink-0 fill-none stroke-current stroke-[1.5] text-muted-foreground transition-transform [details[open]>summary>&]:rotate-90 motion-reduce:transition-none"
                        >
                            <path d="M6 4l4 4-4 4" />
                        </svg>
                        <svg
                            viewBox="0 0 16 16"
                            aria-hidden="true"
                            class="size-4 shrink-0 fill-primary/15 stroke-primary stroke-[1.2] [stroke-linejoin:round]"
                        >
                            <path d="M1.5 3.5h4l1.5 1.5h7.5v8h-13z" />
                        </svg>
                        <span class="truncate">{node.name}</span>
                    </summary>
                    <ul
                        role="list"
                        class="ml-[calc(0.375rem+0.375rem)] border-l pl-2"
                    >
                        {@render list(node.children)}
                    </ul>
                </details>
            {:else}
                <span
                    aria-current={node.active ? 'true' : undefined}
                    class="flex items-center gap-1.5 rounded-md py-1 pr-1.5 pl-[calc(0.375rem+0.75rem+0.375rem)] aria-[current=true]:bg-muted aria-[current=true]:font-medium"
                >
                    <svg
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        class="size-4 shrink-0 fill-none stroke-muted-foreground stroke-[1.2] [stroke-linejoin:round]"
                    >
                        <path d="M3.5 1.5h6l3 3v10h-9z M9.5 1.5v3h3" />
                    </svg>
                    <span class="truncate">{node.name}</span>
                </span>
            {/if}
        </li>
    {/each}
{/snippet}

<ul
    bind:this={ref}
    role="list"
    data-tlxk="file-tree"
    {...restProps}
    class={cn('font-mono text-sm [interpolate-size:allow-keywords]', className)}
>
    {@render list(items)}
</ul>
