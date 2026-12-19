export function interval(
    fn: () => void,
    delay: number,
): { start: () => void; stop: () => void } {
    let handle: number | null = null;
    let last = 0;

    function loop(timestamp: number) {
        if (timestamp - last >= delay) {
            fn();
            last = timestamp;
        }

        handle = requestAnimationFrame(loop);
    }

    function start() {
        if (handle === null) {
            last = performance.now();
            handle = requestAnimationFrame(loop);
        }
    }

    function stop() {
        if (handle !== null) {
            cancelAnimationFrame(handle);
            handle = null;
        }
    }

    return { start, stop };
}
