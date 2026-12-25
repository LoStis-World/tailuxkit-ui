<script lang="ts" module>
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type AutoSkeletonProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>,
        HTMLDivElement
    > & {
        loading: boolean;
        label?: string;
        pulse?: boolean;
    };
</script>

<script lang="ts">
    import { on } from 'svelte/events';
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        loading,
        label = 'Loading',
        pulse = false,
        class: className,
        children,
        ...restProps
    }: AutoSkeletonProps = $props();

    let waited = false;

    function reveal(node: HTMLElement) {
        if (loading) {
            waited = true;

            return;
        }

        if (!waited) {
            return;
        }

        waited = false;
        node.dataset.revealing = '';

        const stop = () => delete node.dataset.revealing;
        const off = on(node, 'animationend', (event) => {
            if (event.target === node) {
                stop();
            }
        });

        return () => {
            off();
            stop();
        };
    }
</script>

<span role="status" class="sr-only">{loading ? label : ''}</span>
<div
    bind:this={ref}
    data-tlxk="auto-skeleton"
    data-loading={loading || undefined}
    data-pulse={pulse || undefined}
    inert={loading}
    {@attach reveal}
    class={cn('auto-skeleton', className)}
    {...restProps}
>
    {@render children?.()}
</div>
