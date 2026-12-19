<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { ProgressiveBlurProps } from './index.js';

    let {
        ref = $bindable(null),
        side = 'bottom',
        size = '6rem',
        strength = 16,
        label,
        class: className,
        children,
        ...restProps
    }: ProgressiveBlurProps = $props();

    const layers = 6;
    const step = 100 / (layers + 2);

    const edges = [
        {
            name: 'top',
            class: 'inset-x-0 top-0 h-(--pb-size) [--pb-dir:to_top] group-data-[side=top]/pb:block group-data-[side=y]/pb:block group-data-scroll/pb:supports-[timeline-scope:none]:[animation-timeline:--pb-y] group-data-scroll/pb:supports-[timeline-scope:none]:[animation-direction:reverse] group-data-scroll/pb:supports-[timeline-scope:none]:[animation-range:0_var(--pb-size)]',
        },
        {
            name: 'bottom',
            class: 'inset-x-0 bottom-0 h-(--pb-size) [--pb-dir:to_bottom] group-data-[side=bottom]/pb:block group-data-[side=y]/pb:block group-data-scroll/pb:supports-[timeline-scope:none]:[animation-timeline:--pb-y] group-data-scroll/pb:supports-[timeline-scope:none]:[animation-range:calc(100%-var(--pb-size))_100%]',
        },
        {
            name: 'left',
            class: 'inset-y-0 left-0 w-(--pb-size) [--pb-dir:to_left] group-data-[side=left]/pb:block group-data-[side=x]/pb:block group-data-scroll/pb:supports-[timeline-scope:none]:[animation-timeline:--pb-x] group-data-scroll/pb:supports-[timeline-scope:none]:[animation-direction:reverse] group-data-scroll/pb:supports-[timeline-scope:none]:[animation-range:0_var(--pb-size)]',
        },
        {
            name: 'right',
            class: 'inset-y-0 right-0 w-(--pb-size) [--pb-dir:to_right] group-data-[side=right]/pb:block group-data-[side=x]/pb:block group-data-scroll/pb:supports-[timeline-scope:none]:[animation-timeline:--pb-x] group-data-scroll/pb:supports-[timeline-scope:none]:[animation-range:calc(100%-var(--pb-size))_100%]',
        },
    ];

    function edgeFallback(node: HTMLElement) {
        if (CSS.supports('timeline-scope', 'none')) {
            return;
        }

        const update = () => {
            for (const edge of node.parentElement?.querySelectorAll<HTMLElement>(
                '[data-edge]',
            ) ?? []) {
                const name = edge.dataset.edge;
                const vertical = name === 'top' || name === 'bottom';
                const reach = vertical ? edge.offsetHeight : edge.offsetWidth;
                const position = vertical ? node.scrollTop : node.scrollLeft;
                const max = vertical
                    ? node.scrollHeight - node.clientHeight
                    : node.scrollWidth - node.clientWidth;
                const distance =
                    name === 'top' || name === 'left'
                        ? position
                        : max - position;

                edge.style.setProperty(
                    '--view-progress',
                    String(
                        1 - Math.min(1, Math.max(0, distance / (reach || 1))),
                    ),
                );
            }
        };

        const observer = new ResizeObserver(update);

        observer.observe(node);
        node.addEventListener('scroll', update, { passive: true });

        return () => {
            observer.disconnect();
            node.removeEventListener('scroll', update);
        };
    }
</script>

{#snippet blur()}
    {#each edges as edge (edge.name)}
        <div
            aria-hidden="true"
            data-edge={edge.name}
            class={[
                'pointer-events-none absolute z-10 hidden group-data-scroll/pb:supports-[timeline-scope:none]:[animation-name:view-progress] group-data-scroll/pb:supports-[timeline-scope:none]:[animation-duration:auto] group-data-scroll/pb:supports-[timeline-scope:none]:[animation-timing-function:linear] group-data-scroll/pb:supports-[timeline-scope:none]:[animation-fill-mode:both]',
                edge.class,
            ]}
        >
            {#each { length: layers }, i (i)}
                <div
                    class="absolute inset-0 [mask-image:linear-gradient(var(--pb-dir),transparent_var(--pb-a),#000_var(--pb-b),#000_var(--pb-c),transparent_var(--pb-d))] backdrop-blur-(--pb-blur) group-data-scroll/pb:opacity-[calc(1-var(--view-progress))]"
                    style:--pb-blur="{strength / 2 ** (layers - 1 - i)}px"
                    style:--pb-a="{i * step}%"
                    style:--pb-b="{(i + 1) * step}%"
                    style:--pb-c="{i === layers - 1 ? 100 : (i + 2) * step}%"
                    style:--pb-d="{i === layers - 1 ? 100 : (i + 3) * step}%"
                ></div>
            {/each}
        </div>
    {/each}
{/snippet}

{#if children}
    <div
        bind:this={ref}
        data-tlxk="progressive-blur"
        data-side={side}
        data-scroll=""
        style:--pb-size={size}
        {...restProps}
        class={cn(
            'group/pb relative overflow-hidden [timeline-scope:--pb-x,--pb-y]',
            className,
        )}
    >
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <div
            {@attach edgeFallback}
            role={label ? 'region' : undefined}
            aria-label={label}
            tabindex="0"
            class="size-full overflow-auto outline-none [scroll-timeline:--pb-y_y,--pb-x_x] focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
        >
            {@render children()}
        </div>
        {@render blur()}
    </div>
{:else}
    <div
        bind:this={ref}
        aria-hidden="true"
        data-tlxk="progressive-blur"
        data-side={side}
        style:--pb-size={size}
        {...restProps}
        class={cn(
            'group/pb pointer-events-none absolute inset-0 z-10',
            className,
        )}
    >
        {@render blur()}
    </div>
{/if}
