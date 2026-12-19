<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type ScratchCardProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        revealed?: boolean;
        hint?: string;
        revealLabel?: string;
        brush?: number;
        threshold?: number;
        coverClass?: string;
        onreveal?: () => void;
        children: Snippet;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button } from '@/components/ui/button';
    import { scratch } from './scratch.js';

    let {
        ref = $bindable(null),
        revealed = $bindable(false),
        hint = 'Scratch here',
        revealLabel = 'Show without scratching',
        brush = 44,
        threshold = 0.5,
        coverClass,
        onreveal,
        class: className,
        children,
        ...restProps
    }: ScratchCardProps = $props();

    let content = $state<HTMLElement | null>(null);
    let painted = $state(false);
    let started = $state(false);

    function reveal() {
        revealed = true;
        onreveal?.();
    }

    function surface(canvas: HTMLCanvasElement) {
        const stop = scratch(canvas, { brush, threshold, onreveal: reveal });

        painted = true;

        return stop;
    }
</script>

<div
    bind:this={ref}
    data-tlxk="scratch-card"
    data-revealed={revealed ? '' : undefined}
    {...restProps}
    class={cn('flex w-full max-w-sm flex-col items-center gap-3', className)}
>
    <div
        class="relative isolate w-full overflow-hidden rounded-3xl border bg-card text-card-foreground"
    >
        <div
            bind:this={content}
            data-tlxk="scratch-card-content"
            tabindex="-1"
            inert={!revealed}
            class="outline-none"
        >
            {@render children()}
        </div>
        <div
            aria-hidden="true"
            data-tlxk="scratch-card-cover"
            class={cn(
                'absolute inset-0 text-muted-foreground motion-safe:transition-opacity motion-safe:duration-500',
                !painted && 'bg-current',
                revealed && 'pointer-events-none opacity-0',
                coverClass,
            )}
        >
            <canvas
                {@attach surface}
                onpointerdown={() => (started = true)}
                class="size-full cursor-crosshair touch-none"
            ></canvas>
            <span
                class={cn(
                    'pointer-events-none absolute inset-x-0 bottom-4 text-center text-sm font-medium text-background motion-safe:transition-opacity',
                    started && 'opacity-0',
                )}
            >
                {hint}
            </span>
        </div>
    </div>
    <Button
        variant="ghost"
        size="sm"
        disabled={revealed}
        class={revealed ? 'invisible' : undefined}
        onclick={() => {
            reveal();
            requestAnimationFrame(() => content?.focus());
        }}
    >
        {revealLabel}
    </Button>
</div>
