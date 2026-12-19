<script lang="ts" module>
    export type SessionTimeoutProps = {
        warnAfter?: number;
        countdown?: number;
        title?: string;
        description?: string;
        stayLabel?: string;
        leaveLabel?: string;
        channel?: string;
        active?: boolean;
        onextend?: () => void;
        ontimeout: () => void;
    };
</script>

<script lang="ts">
    import { Button } from '@/components/ui/button';
    import * as Dialog from '@/components/dialog';
    import { watchIdle } from './idle.js';

    let {
        warnAfter = 14 * 60,
        countdown = 60,
        title = 'Are you still there?',
        description = 'You will be signed out soon to keep your account safe.',
        stayLabel = 'Stay signed in',
        leaveLabel = 'Sign out now',
        channel = 'session-timeout',
        active = true,
        onextend,
        ontimeout,
    }: SessionTimeoutProps = $props();

    let left = $state<number | null>(null);
    let watcher: ReturnType<typeof watchIdle> | undefined;

    const clock = $derived(
        `${Math.floor((left ?? 0) / 60)}:${String((left ?? 0) % 60).padStart(2, '0')}`,
    );

    function watch() {
        if (!active) {
            return;
        }

        watcher = watchIdle({
            warnAfter,
            countdown,
            channel,
            onchange: (seconds) => (left = seconds),
            ontimeout: () => ontimeout(),
        });

        return () => {
            watcher?.stop();
            left = null;
        };
    }

    function stay() {
        watcher?.extend();
        onextend?.();
    }
</script>

<div {@attach watch} data-tlxk="session-timeout" class="contents">
    <Dialog.Root
        bind:open={
            () => left !== null,
            (open) => {
                if (!open && left) {
                    stay();
                }
            }
        }
    >
        <Dialog.Content role="alertdialog" dismissable={false} class="max-w-sm">
            <Dialog.Title>{title}</Dialog.Title>
            <Dialog.Description>{description}</Dialog.Description>
            <p
                role="timer"
                data-tlxk="session-timeout-clock"
                class="my-6 text-center text-5xl font-semibold tracking-tight tabular-nums"
            >
                {clock}
            </p>
            <div class="grid gap-2">
                <Button autofocus onclick={stay}>{stayLabel}</Button>
                <Button variant="ghost" onclick={() => ontimeout()}>
                    {leaveLabel}
                </Button>
            </div>
        </Dialog.Content>
    </Dialog.Root>
</div>
