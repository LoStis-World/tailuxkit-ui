<script lang="ts">
    import { cn } from '@/lib/utils.js';
    import { Button, type ButtonProps } from '@/components/ui/button';
    import type { HamburgerIconMorph, HamburgerIconProps } from './index.js';

    const BARS: Record<
        HamburgerIconMorph,
        { top: string; middle: string; bottom: string }
    > = {
        spin: {
            top: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none group-data-[state=open]:translate-y-1.5 group-data-[state=open]:rotate-45',
            middle: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none group-data-[state=open]:scale-x-0 group-data-[state=open]:opacity-0',
            bottom: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none group-data-[state=open]:-translate-y-1.5 group-data-[state=open]:-rotate-45',
        },
        elastic: {
            top: 'transition duration-[calc(400ms*var(--motion-tempo,1))] ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] motion-reduce:transition-none group-data-[state=open]:translate-y-1.5 group-data-[state=open]:rotate-45',
            middle: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none group-data-[state=open]:scale-x-0 group-data-[state=open]:opacity-0',
            bottom: 'transition duration-[calc(400ms*var(--motion-tempo,1))] ease-[var(--ease-spring,cubic-bezier(0.34,1.56,0.64,1))] motion-reduce:transition-none group-data-[state=open]:-translate-y-1.5 group-data-[state=open]:-rotate-45',
        },
        squeeze: {
            top: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none group-data-[state=open]:translate-y-1.5',
            middle: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none group-data-[state=open]:opacity-0',
            bottom: 'transition duration-[calc(250ms*var(--motion-tempo,1))] ease-[var(--motion-ease,cubic-bezier(0.16,1,0.3,1))] motion-reduce:transition-none group-data-[state=open]:-translate-y-1.5',
        },
    };

    let {
        ref = $bindable(null),
        open = $bindable(false),
        morph = 'spin',
        variant = 'ghost',
        size = 'icon',
        class: className,
        onclick,
        ...restProps
    }: HamburgerIconProps = $props();

    function handleClick(event: MouseEvent) {
        open = !open;
        onclick?.(
            event as MouseEvent & {
                currentTarget: EventTarget & HTMLButtonElement;
            },
        );
    }
</script>

<Button
    bind:ref
    {variant}
    {size}
    data-tlxk="hamburger-icon"
    data-state={open ? 'open' : 'closed'}
    aria-expanded={open}
    aria-label={open ? 'Close menu' : 'Open menu'}
    {...restProps as ButtonProps}
    onclick={handleClick}
    class={cn('group', className)}
>
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        aria-hidden="true"
        class="size-3/5"
    >
        <line
            x1="3"
            y1="6"
            x2="21"
            y2="6"
            class={cn('origin-center transform-fill', BARS[morph].top)}
        />
        <line
            x1="3"
            y1="12"
            x2="21"
            y2="12"
            class={cn('origin-center transform-fill', BARS[morph].middle)}
        />
        <line
            x1="3"
            y1="18"
            x2="21"
            y2="18"
            class={cn('origin-center transform-fill', BARS[morph].bottom)}
        />
    </svg>
</Button>
