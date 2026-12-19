import { on } from 'svelte/events';

export type IdleOptions = {
    warnAfter: number;
    countdown: number;
    channel: string;
    onchange: (secondsLeft: number | null) => void;
    ontimeout: () => void;
};

const ACTIVITY = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;

export function watchIdle({
    warnAfter,
    countdown,
    channel,
    onchange,
    ontimeout,
}: IdleOptions): { extend: () => void; stop: () => void } {
    const shared = new BroadcastChannel(channel);
    let last = Date.now();
    let warned = false;
    let shown: number | null = null;

    function report(seconds: number | null) {
        if (seconds !== shown) {
            shown = seconds;
            onchange(seconds);
        }
    }

    function extend() {
        last = Date.now();
        warned = false;
        report(null);
        shared.postMessage(last);
    }

    function check() {
        const idle = (Date.now() - last) / 1000;

        if (idle < warnAfter) {
            return;
        }

        warned = true;
        report(Math.max(0, Math.ceil(warnAfter + countdown - idle)));

        if (idle >= warnAfter + countdown) {
            stop();
            ontimeout();
        }
    }

    function activity() {
        if (!warned && Date.now() - last > 1000) {
            extend();
        }
    }

    shared.onmessage = (event: MessageEvent<number>) => {
        if (event.data > last) {
            last = event.data;
            warned = false;
            report(null);
        }
    };

    const timer = setInterval(check, 500);
    const offs = [
        ...ACTIVITY.map((name) =>
            on(window, name, activity, { passive: true }),
        ),
        on(document, 'visibilitychange', check),
    ];

    function stop() {
        clearInterval(timer);
        offs.forEach((off) => off());
        shared.close();
    }

    return { extend, stop };
}
