<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import type { HamburgerBarsProps, HamburgerIconMorph } from './index.js';

    const BARS: Record<HamburgerIconMorph, { d: string; class: string }[]> = {
        spin: [
            {
                d: 'M3 6h18',
                class: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] translate-y-[calc(var(--bars)*6px)] rotate-[calc(var(--bars)*45deg)]',
            },
            {
                d: 'M3 12h18',
                class: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] scale-x-[calc(1-var(--bars))] opacity-[calc(1-var(--bars))]',
            },
            {
                d: 'M3 18h18',
                class: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] translate-y-[calc(var(--bars)*-6px)] rotate-[calc(var(--bars)*-45deg)]',
            },
        ],
        elastic: [
            {
                d: 'M3 6h18',
                class: 'transition duration-[calc(400ms*var(--motion-tempo,1))] ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] translate-y-[calc(var(--bars)*6px)] rotate-[calc(var(--bars)*45deg)]',
            },
            {
                d: 'M3 12h18',
                class: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] scale-x-[calc(1-var(--bars))] opacity-[calc(1-var(--bars))]',
            },
            {
                d: 'M3 18h18',
                class: 'transition duration-[calc(400ms*var(--motion-tempo,1))] ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] translate-y-[calc(var(--bars)*-6px)] rotate-[calc(var(--bars)*-45deg)]',
            },
        ],
        squeeze: [
            {
                d: 'M3 6h18',
                class: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] translate-y-[calc(var(--bars)*6px)]',
            },
            {
                d: 'M3 12h18',
                class: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] opacity-[calc(1-var(--bars))]',
            },
            {
                d: 'M3 18h18',
                class: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] translate-y-[calc(var(--bars)*-6px)]',
            },
        ],
        slash: [
            {
                d: 'M12 3.5v17',
                class: 'transition duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] translate-x-[calc((1-var(--bars))*-4.75px)] rotate-[calc(45deg-var(--bars)*180deg)] stroke-4 [stroke-linecap:butt]',
            },
            {
                d: 'M12 3.5v17',
                class: 'transition duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] translate-x-[calc((1-var(--bars))*4.75px)] rotate-[calc(45deg-var(--bars)*90deg)] stroke-4 [stroke-linecap:butt]',
            },
        ],
        pair: [
            {
                d: 'M3 8h18',
                class: 'transition duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] translate-y-[calc(var(--bars)*4px)] rotate-[calc(var(--bars)*45deg)]',
            },
            {
                d: 'M3 16h18',
                class: 'transition duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] translate-y-[calc(var(--bars)*-4px)] rotate-[calc(var(--bars)*-45deg)]',
            },
        ],
        plus: [
            {
                d: 'M4 12h16',
                class: 'transition duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] rotate-[calc(var(--bars)*135deg)]',
            },
            {
                d: 'M12 4v16',
                class: 'transition duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] rotate-[calc(var(--bars)*135deg)]',
            },
        ],
        dots: [
            {
                d: 'M6 6l6 6',
                class: 'transition-[stroke-dasharray,stroke-width] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] [stroke-width:calc(4px-var(--bars)*2px)] [stroke-dasharray:calc(0.01px+var(--bars)*8.5px)_9px]',
            },
            {
                d: 'M18 6l-6 6',
                class: 'transition-[stroke-dasharray,stroke-width] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] [stroke-width:calc(4px-var(--bars)*2px)] [stroke-dasharray:calc(0.01px+var(--bars)*8.5px)_9px]',
            },
            {
                d: 'M6 18l6-6',
                class: 'transition-[stroke-dasharray,stroke-width] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] [stroke-width:calc(4px-var(--bars)*2px)] [stroke-dasharray:calc(0.01px+var(--bars)*8.5px)_9px]',
            },
            {
                d: 'M18 18l-6-6',
                class: 'transition-[stroke-dasharray,stroke-width] duration-[calc(500ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.22,1,0.36,1))] [stroke-width:calc(4px-var(--bars)*2px)] [stroke-dasharray:calc(0.01px+var(--bars)*8.5px)_9px]',
            },
        ],
    };

    let {
        morph = 'spin',
        class: className,
        ...restProps
    }: HamburgerBarsProps = $props();
</script>

<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    aria-hidden="true"
    data-tlxk="hamburger-bars"
    {...restProps}
    class={cn(
        'size-5 overflow-visible [--bars:0] in-[[aria-expanded=true],details[open]>summary,:is(dialog[open],:popover-open)_[data-menu-close]]:[--bars:1]',
        className,
    )}
>
    {#each BARS[morph] as bar, i (i)}
        <path
            d={bar.d}
            class={cn(
                'origin-center transform-fill motion-reduce:transition-none starting:[--bars:0]',
                bar.class,
            )}
        />
    {/each}
</svg>
