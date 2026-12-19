import { on } from 'svelte/events';
import { observer } from '@/lib/observer.js';

export type GrainPile = { value: number; highlight?: boolean };

export type Grains = {
    show: (piles: GrainPile[], grain: number) => void;
    compare: (piles: GrainPile[], next: number[], grain: number) => void;
    mix: (value: number) => void;
    destroy: () => void;
};

type Spot = [x: number, y: number, radius: number, heat: number];
type Grain = {
    now: Spot;
    from: Spot;
    to: Spot;
    delay: number;
    stays?: boolean;
};

const DURATION = 850;
const SPREAD = 550;
const STEPS = 5;
const FLIGHT = 0.3;

function noise(seed: number): number {
    const value = Math.sin(seed * 91.7 + 13.1) * 47453.5;

    return value - Math.floor(value);
}

export function grains(
    canvas: HTMLCanvasElement,
    onready: (ready: boolean) => void,
): Grains {
    const context = canvas.getContext('2d');

    if (!context) {
        return {
            show: () => {},
            compare: () => {},
            mix: () => {},
            destroy: () => {},
        };
    }

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let all: Grain[] = [];
    let piles: GrainPile[] = [];
    let later: number[] | null = null;
    let mixed = 0;
    let wanted = 0;
    let unit = 1;
    let ratio = 1;
    let width = 0;
    let height = 0;
    let seen = still;
    let round = 0;
    let frame = 0;

    const countOf = (value: number) => Math.max(0, Math.round(value / unit));

    function places(counts: number[], most: number): Spot[][] {
        const slot = width / piles.length;
        const span = slot * 0.82;
        const tall = (size: number) =>
            Math.ceil(most / Math.max(1, Math.floor(span / size))) * size;
        let size = Math.round(16 * ratio) / ratio;

        while (size > 2 && tall(size) > height) {
            size -= size > 6 ? 1 / ratio : 0.25;
        }

        const across = Math.max(1, Math.floor(span / size));

        return counts.map((count, pile) => {
            const left = slot * (pile + 0.5) - (across * size) / 2;
            const start = Math.round(left * ratio) / ratio;

            return Array.from({ length: count }, (_, i): Spot => {
                const row = Math.floor(i / across);
                const inRow = Math.min(across, count - row * across);
                const column = (i % across) + Math.floor((across - inRow) / 2);

                return [
                    start + (column + 0.5) * size,
                    height - (row + 0.5) * size,
                    size * 0.42,
                    piles[pile].highlight ? 1 : 0,
                ];
            });
        });
    }

    function pair(next: number[]) {
        if (!width || !height || !piles.length) {
            return;
        }

        const counts = [
            piles.map(({ value }) => countOf(value)),
            piles.map((_, pile) => countOf(next[pile] ?? 0)),
        ];
        const most = Math.max(1, ...counts.flat());
        const [before, after] = counts.map((list) => places(list, most));
        const leaving: { spot: Spot; rank: number }[] = [];
        const arriving: { spot: Spot; rank: number }[] = [];

        all = before.flatMap((spots, pile) => {
            const keep = Math.min(spots.length, after[pile].length);

            spots.slice(keep).forEach((spot, i, { length }) => {
                leaving.push({ spot, rank: 1 - i / length });
            });
            after[pile].slice(keep).forEach((spot, i, { length }) => {
                arriving.push({ spot, rank: i / length });
            });

            return spots.slice(0, keep).map((from, i) => ({
                now: [...from] as Spot,
                from,
                to: after[pile][i],
                delay: 0,
                stays: true,
            }));
        });

        leaving.sort((a, b) => a.rank - b.rank);
        arriving.sort((a, b) => a.rank - b.rank);

        const movers = Math.max(leaving.length, arriving.length);

        for (let i = 0; i < movers; i++) {
            const source = leaving[i]?.spot ?? arriving[i].spot;
            const goal = arriving[i]?.spot ?? leaving[i].spot;
            const from: Spot = leaving[i]
                ? source
                : [source[0], source[1], 0, source[3]];
            const to: Spot = arriving[i]
                ? goal
                : [goal[0], goal[1], 0, goal[3]];

            all.push({
                now: [...from],
                from,
                to,
                delay: (i / movers) * (1 - FLIGHT),
            });
        }

        blend();
    }

    function blend() {
        for (const grain of all) {
            move(
                grain,
                grain.stays
                    ? mixed
                    : Math.min(1, Math.max(0, (mixed - grain.delay) / FLIGHT)),
            );
        }

        draw();
    }

    function chase() {
        mixed += (wanted - mixed) * 0.22;

        if (still || Math.abs(wanted - mixed) < 0.001) {
            mixed = wanted;
        }

        blend();
        frame = mixed === wanted ? 0 : requestAnimationFrame(chase);
    }

    function move({ now: at, from, to }: Grain, part: number) {
        const eased = part < 0.5 ? 4 * part ** 3 : 1 - (-2 * part + 2) ** 3 / 2;
        const arc =
            Math.sin(Math.PI * eased) *
            Math.min(height * 0.3, Math.abs(to[0] - from[0]) * 0.35);

        for (let i = 0; i < 4; i++) {
            at[i] = from[i] + (to[i] - from[i]) * eased;
        }

        at[1] = Math.max(at[1] - arc, Math.min(at[1], at[2]));
    }

    function arrange(animate: boolean) {
        if (!width || !height || !piles.length) {
            return;
        }

        const first = !all.length;

        round++;

        const counts = piles.map(({ value }) => countOf(value));
        const spots = places(counts, Math.max(1, ...counts))
            .flat()
            .map((spot, i) => ({ spot, rank: noise(i + round * 1000) }))
            .sort((a, b) => a.rank - b.rank);

        all = Array.from(
            { length: Math.max(all.length, spots.length) },
            (_, i) => {
                const old = all[i]?.now;
                const to: Spot = spots[i]?.spot ?? [old[0], old[1], 0, old[3]];
                const from: Spot = old
                    ? [...old]
                    : first
                      ? [to[0], -20 - noise(i) * height * 0.4, to[2], to[3]]
                      : [to[0], to[1], 0, to[3]];

                return {
                    now: animate ? [...from] : [...to],
                    from,
                    to,
                    delay:
                        (1 - to[1] / height) * SPREAD * 0.7 +
                        noise(i + 7) * SPREAD * 0.3,
                };
            },
        );

        cancelAnimationFrame(frame);

        if (animate) {
            play(performance.now());
        } else {
            settle();
        }
    }

    function settle() {
        all = all.filter(({ to }) => to[2] > 0);
        draw();
    }

    function play(begin: number) {
        function step(now: number) {
            const time = now - begin;

            for (const grain of all) {
                move(
                    grain,
                    Math.min(1, Math.max(0, (time - grain.delay) / DURATION)),
                );
            }

            if (time < DURATION + SPREAD) {
                draw();
                frame = requestAnimationFrame(step);
            } else {
                settle();
            }
        }

        frame = requestAnimationFrame(step);
    }

    function dots(match: (heat: number) => boolean) {
        if (!context) {
            return;
        }

        context.beginPath();

        for (const {
            now: [x, y, radius, heat],
        } of all) {
            if (radius > 0.1 && match(heat)) {
                context.moveTo(x + radius, y);
                context.arc(x, y, radius, 0, Math.PI * 2);
            }
        }

        context.fill();
    }

    function draw() {
        if (!context) {
            return;
        }

        const { color, caretColor } = getComputedStyle(canvas);

        context.clearRect(0, 0, width, height);
        context.fillStyle = color;
        dots((heat) => heat < 1);
        context.fillStyle = caretColor;

        for (let step = 1; step <= STEPS; step++) {
            context.globalAlpha = step / STEPS;
            dots((heat) => Math.round(heat * STEPS) === step);
        }

        context.globalAlpha = 1;
    }

    const resize = new ResizeObserver(() => {
        ratio = Math.min(2, window.devicePixelRatio || 1);

        width = canvas.offsetWidth;
        height = canvas.offsetHeight;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        context.scale(ratio, ratio);

        if (later) {
            pair(later);
        } else if (seen) {
            arrange(!all.length && !still);
        }
    });

    resize.observe(canvas);

    const stop = still
        ? undefined
        : observer({
              elements: canvas,
              options: { threshold: 0.3 },
              callback: (_, visible) => {
                  if (visible && !seen) {
                      seen = true;

                      if (!later) {
                          arrange(true);
                      }
                  }
              },
          });
    const off = on(canvas, 'transitionend', draw);

    onready(true);

    return {
        show: (nextPiles, grain) => {
            piles = nextPiles;
            later = null;
            unit = Math.max(Number.EPSILON, grain);

            if (seen) {
                arrange(!still);
            }
        },
        compare: (nextPiles, next, grain) => {
            cancelAnimationFrame(frame);
            frame = 0;
            piles = nextPiles;
            later = next;
            unit = Math.max(Number.EPSILON, grain);
            mixed = wanted;
            pair(next);
        },
        mix: (value) => {
            wanted = Math.min(1, Math.max(0, value));

            if (later) {
                frame ||= requestAnimationFrame(chase);
            }
        },
        destroy: () => {
            resize.disconnect();
            stop?.();
            off();
            cancelAnimationFrame(frame);
            onready(false);
        },
    };
}
