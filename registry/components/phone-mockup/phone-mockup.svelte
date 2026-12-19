<script lang="ts" module>
    import type { Snippet } from 'svelte';
    import type { HTMLAttributes } from 'svelte/elements';
    import type { WithElementRef } from '@/lib/utils.js';

    export type PhoneMockupCutout = 'island' | 'notch' | 'punch' | 'none';

    export type PhoneMockupProps = WithElementRef<
        HTMLAttributes<HTMLDivElement>
    > & {
        cutout?: PhoneMockupCutout;
        statusBar?: boolean;
        time?: string;
        homeIndicator?: boolean;
        buttons?: boolean;
        scroll?: boolean;
        children: Snippet;
        screenClass?: string;
    };
</script>

<script lang="ts">
    import { cn } from '@/lib/utils.js';

    let {
        ref = $bindable(null),
        cutout = 'island',
        statusBar = true,
        time = '9:41',
        homeIndicator = true,
        buttons = true,
        scroll = true,
        children,
        class: className,
        screenClass,
        ...restProps
    }: PhoneMockupProps = $props();
</script>

<div
    bind:this={ref}
    data-tlxk="phone-mockup"
    {...restProps}
    class={cn('h-[39rem] w-72 shrink-0 @container', className)}
>
    <div
        class={cn(
            'relative size-full rounded-[13cqw] bg-neutral-900 p-[1.6cqw] shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.14),0_0_0_1px_rgb(0_0_0/0.35),0_20px_40px_-12px_rgb(0_0_0/0.35),0_40px_80px_-24px_rgb(0_0_0/0.25)]',
            buttons &&
                'before:absolute before:top-[22%] before:right-[-1.2%] before:h-[10%] before:w-[1.2%] before:rounded-r-sm before:bg-neutral-800 after:absolute after:top-[18%] after:left-[-1.2%] after:h-[14%] after:w-[1.2%] after:rounded-l-sm after:bg-neutral-800',
        )}
    >
        <div
            class={cn(
                'relative flex size-full flex-col overflow-clip rounded-[11.4cqw] bg-background text-foreground @container',
                screenClass,
            )}
        >
            {#if cutout === 'island'}
                <span
                    aria-hidden="true"
                    class="absolute top-[3cqw] left-1/2 z-10 h-[9cqw] w-[31cqw] -translate-x-1/2 rounded-full bg-black"
                ></span>
            {:else if cutout === 'notch'}
                <span
                    aria-hidden="true"
                    class="absolute top-0 left-1/2 z-10 h-[7.5cqw] w-[44cqw] -translate-x-1/2 rounded-b-[5cqw] bg-black"
                ></span>
            {:else if cutout === 'punch'}
                <span
                    aria-hidden="true"
                    class="absolute top-[4cqw] left-1/2 z-10 size-[3.6cqw] -translate-x-1/2 rounded-full bg-black"
                ></span>
            {/if}

            {#if statusBar}
                <div
                    aria-hidden="true"
                    class="flex h-[13cqw] shrink-0 items-center justify-between px-[8cqw] pt-[1cqw] text-[4cqw] font-semibold"
                >
                    <span>{time}</span>
                    <span class="flex items-center gap-[1.4cqw]">
                        <svg
                            viewBox="0 0 18 12"
                            class="h-[3cqw]"
                            fill="currentColor"
                        >
                            <rect x="0" y="8" width="3" height="4" rx="1" />
                            <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
                            <rect x="10" y="3" width="3" height="9" rx="1" />
                            <rect x="15" y="0" width="3" height="12" rx="1" />
                        </svg>
                        <svg
                            viewBox="0 0 16 12"
                            class="h-[3cqw]"
                            fill="currentColor"
                        >
                            <path
                                d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .8 3.3L2 4.6a8.6 8.6 0 0 1 6-2.4Z"
                            />
                            <path
                                d="M8 5.7c1.4 0 2.6.5 3.6 1.4l1.2-1.3A7 7 0 0 0 8 3.9a7 7 0 0 0-4.8 1.9l1.2 1.3c1-.9 2.2-1.4 3.6-1.4Z"
                            />
                            <path
                                d="M8 9.1c.5 0 1 .2 1.3.5L8 11 6.7 9.6c.3-.3.8-.5 1.3-.5Z"
                            />
                        </svg>
                        <svg viewBox="0 0 27 12" class="h-[3cqw]" fill="none">
                            <rect
                                x="0.5"
                                y="0.5"
                                width="23"
                                height="11"
                                rx="3"
                                stroke="currentColor"
                                stroke-opacity="0.4"
                            />
                            <rect
                                x="2"
                                y="2"
                                width="16"
                                height="8"
                                rx="1.6"
                                fill="currentColor"
                            />
                            <path
                                d="M25 4v4c.8-.3 1.3-1.1 1.3-2S25.8 4.3 25 4Z"
                                fill="currentColor"
                                fill-opacity="0.4"
                            />
                        </svg>
                    </span>
                </div>
            {/if}

            <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
            <div
                tabindex={scroll ? 0 : undefined}
                class={cn(
                    'relative min-h-0 flex-1 overflow-clip',
                    scroll &&
                        'overflow-y-auto overscroll-contain outline-none scrollbar-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset [&::-webkit-scrollbar]:hidden',
                )}
            >
                {@render children()}
            </div>

            {#if homeIndicator}
                <span
                    aria-hidden="true"
                    class="absolute bottom-[2.2cqw] left-1/2 z-10 h-[1.4cqw] w-[36cqw] -translate-x-1/2 rounded-full bg-current opacity-60"
                ></span>
            {/if}
        </div>
    </div>
</div>
