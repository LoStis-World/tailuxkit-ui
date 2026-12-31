export type MeltDirection = 'up' | 'down' | 'left' | 'right';

export type MeltEffect = 'melt' | 'ink' | 'strands' | 'sand';

export type MeltOptions = {
    effect: MeltEffect;
    direction: MeltDirection;
    first: 'light' | 'dark';
    strength: number;
    duration: number;
};

const SHARPNESS = { melt: 2.5, ink: 6, strands: 4, sand: 3 };
const RUSH = 4;

const settle = (t: number) => 1 - (1 - t) ** 3;

export function createMelt() {
    let root: HTMLElement | undefined;
    let options: MeltOptions;
    let current = -1;
    let target = -1;
    let stop: (() => void) | undefined;

    function run() {
        if (!root || stop || target === current) {
            return;
        }

        const layers = [
            ...root.querySelectorAll<HTMLElement>(':scope > [data-layer]'),
        ];
        const [leave, enter] = root.querySelectorAll('filter');
        const from = layers[current];
        const to = layers[target];
        const forward = target > current;
        current = target;

        if (
            !from ||
            !to ||
            matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        const { effect, direction, first, strength, duration } = options;
        const sharpness = SHARPNESS[effect];
        const sideways = direction === 'left' || direction === 'right';
        const sign =
            (direction === 'up' || direction === 'left') === forward ? 1 : -1;
        const shift =
            (sideways ? root.offsetWidth : root.offsetHeight) * strength * sign;
        const tempo =
            parseFloat(
                getComputedStyle(root).getPropertyValue('--motion-tempo'),
            ) || 1;
        const total = duration * tempo;
        const [leaveMove, enterMove] = [leave, enter].map((filter) =>
            filter.querySelector('feDisplacementMap'),
        );
        const shape = enter.querySelector('[data-shape]');
        const goal = target;
        let elapsed = 0;
        let last = 0;
        let frame = 0;

        for (const layer of layers) {
            const shown = layer === from || layer === to;

            layer.style.transition = 'none';
            layer.style.visibility = shown ? 'visible' : 'hidden';
            layer.style.opacity = shown ? '1' : '0';
        }

        to.style.zIndex = '1';

        function paint(t: number) {
            const progress = settle(t);
            const offset = progress * (sharpness + 1) - sharpness;
            const [slope, base] =
                first === 'light'
                    ? [sharpness, offset]
                    : [-sharpness, offset + sharpness];

            leaveMove?.setAttribute('scale', (shift * progress).toFixed(1));
            enterMove?.setAttribute(
                'scale',
                (shift * (progress - 1)).toFixed(1),
            );
            shape?.setAttribute(
                'values',
                `0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 ${slope} 0 ${base.toFixed(3)}`,
            );
            from.style.filter = `url(#${leave.id}) brightness(${1 - progress * 0.2})`;
            to.style.filter = `url(#${enter.id}) brightness(${0.8 + progress * 0.2})`;
        }

        function finish() {
            cancelAnimationFrame(frame);
            stop = undefined;

            for (const layer of layers) {
                for (const name of [
                    'visibility',
                    'opacity',
                    'filter',
                    'z-index',
                ]) {
                    layer.style.removeProperty(name);
                }
            }

            void from.offsetWidth;
            layers.forEach((layer) => layer.style.removeProperty('transition'));
        }

        function tick(now: number) {
            elapsed += (now - (last || now)) * (target === goal ? 1 : RUSH);
            last = now;

            if (elapsed < total) {
                paint(elapsed / total);
                frame = requestAnimationFrame(tick);
            } else {
                finish();
                run();
            }
        }

        stop = finish;
        paint(0);
        frame = requestAnimationFrame(tick);
    }

    return {
        mount(node: HTMLElement) {
            root = node;

            return () => {
                stop?.();
                root = undefined;
            };
        },
        show(index: number, next: MeltOptions) {
            options = next;
            target = index;

            if (current < 0) {
                current = index;
            }

            run();
        },
    };
}
