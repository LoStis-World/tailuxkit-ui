<script lang="ts" module>
    export type NotchToastType =
        'success' | 'error' | 'warning' | 'info' | 'loading';

    export type NotchToastAction = { label: string; onClick?: () => void };

    export type NotchToastProps = {
        type: NotchToastType;
        title: string;
        description?: string;
        action?: NotchToastAction;
        align?: 'start' | 'center' | 'end';
        closeToast?: () => void;
    };

    const icons: Record<NotchToastType, string> = {
        success: 'm7 12.5 3.5 3.5L17 9',
        error: 'm8 8 8 8m0-8-8 8',
        warning: 'M12 7v6m0 4v.01',
        info: 'M12 11v6m0-10v.01',
        loading: 'M12 5a7 7 0 1 0 7 7',
    };
</script>

<script lang="ts">
    import { Button } from '@/components/ui/button';

    let {
        type,
        title,
        description,
        action,
        align = 'center',
        closeToast,
    }: NotchToastProps = $props();
</script>

<div
    data-tlxk="notch-toast"
    data-type={type}
    data-align={align}
    data-open={Boolean(description || action) || undefined}
    class="group/notch flex w-(--width) flex-col items-center text-sm text-background drop-shadow-lg max-[600px]:w-full motion-safe:transition-opacity motion-safe:duration-300 [[data-expanded=false][data-front=false]_&]:opacity-0 data-[align=end]:items-end data-[align=start]:items-start"
>
    <div
        data-tlxk="notch-toast-tab"
        class="relative flex h-9 max-w-full items-center gap-2 rounded-[1.125rem] bg-foreground ps-2 pe-4 font-medium motion-safe:delay-300 group-data-open/notch:rounded-b-none group-data-open/notch:before:scale-100 group-data-open/notch:after:scale-100 before:absolute before:right-[calc(100%-0.5px)] before:bottom-0 before:size-3 before:origin-bottom-right before:scale-0 before:bg-[radial-gradient(circle_0.75rem_at_0_0,transparent_calc(100%-0.5px),var(--foreground))] motion-safe:before:delay-300 after:absolute after:bottom-0 after:left-[calc(100%-0.5px)] after:size-3 after:origin-bottom-left after:scale-0 after:bg-[radial-gradient(circle_0.75rem_at_100%_0,transparent_calc(100%-0.5px),var(--foreground))] motion-safe:after:delay-300 group-data-[align=end]/notch:after:hidden group-data-[align=start]/notch:before:hidden motion-safe:transition-[border-radius] motion-safe:duration-200 motion-safe:before:transition-[scale] motion-safe:before:duration-300 motion-safe:after:transition-[scale] motion-safe:after:duration-300 group-data-open/notch:starting:rounded-b-[1.125rem] group-data-open/notch:starting:before:scale-0 group-data-open/notch:starting:after:scale-0"
    >
        <span
            aria-hidden="true"
            class="grid size-5 shrink-0 place-items-center rounded-full [--background:var(--foreground)] group-data-[type=error]/notch:bg-destructive group-data-[type=info]/notch:bg-info group-data-[type=info]/notch:text-info-foreground group-data-[type=success]/notch:bg-success group-data-[type=success]/notch:text-success-foreground group-data-[type=warning]/notch:bg-warning group-data-[type=warning]/notch:text-warning-foreground"
        >
            <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-4 group-data-[type=loading]/notch:size-5 motion-safe:group-data-[type=loading]/notch:animate-spin"
            >
                <path d={icons[type]} />
            </svg>
        </span>
        <span class="truncate">{title}</span>
    </div>

    {#if description || action}
        <div
            data-tlxk="notch-toast-body"
            class="-mt-px w-full bg-foreground [clip-path:inset(0_round_var(--corners))] [--corners:1.125rem] group-data-[align=end]/notch:[--corners:1.125rem_0_1.125rem_1.125rem] group-data-[align=start]/notch:[--corners:0_1.125rem_1.125rem_1.125rem] motion-safe:delay-300 motion-safe:duration-500 motion-safe:ease-[var(--ease-emphasized,cubic-bezier(0.16,1,0.3,1))] motion-safe:transition-[clip-path] starting:[clip-path:inset(0_30%_100%_30%_round_var(--corners))]"
        >
            <div
                class="grid gap-3 p-4 motion-safe:delay-450 motion-safe:duration-300 motion-safe:transition-opacity starting:opacity-0"
            >
                {#if description}
                    <p class="text-pretty text-background/80">{description}</p>
                {/if}
                {#if action}
                    <Button
                        size="sm"
                        variant="secondary"
                        class="w-full"
                        onclick={() => {
                            action.onClick?.();
                            closeToast?.();
                        }}
                    >
                        {action.label}
                    </Button>
                {/if}
            </div>
        </div>
    {/if}
</div>
