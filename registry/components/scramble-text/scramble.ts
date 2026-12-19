const SETS = {
    letters: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*+=/<>?',
    binary: '01',
    blocks: '░▒▓█',
} as const;

export type ScrambleSet = 'match' | keyof typeof SETS;
export type ScrambleFrom = 'start' | 'end' | 'center' | 'random';

export type ScrambleOptions = {
    duration?: number;
    speed?: number;
    set?: ScrambleSet | ScrambleSet[];
    characters?: string;
    from?: ScrambleFrom;
    keep?: string | RegExp;
};

const PUNCTUATION = /[^\p{L}\p{N}]/u;

function matching(letter: string): string {
    if (/\p{N}/u.test(letter)) {
        return SETS.numbers;
    }

    return letter === letter.toLowerCase()
        ? SETS.letters.slice(26)
        : SETS.letters.slice(0, 26);
}

function ranks(count: number, from: ScrambleFrom): number[] {
    const order = Array.from({ length: count }, (_, i) => i);

    if (from === 'end') {
        order.reverse();
    } else if (from === 'center') {
        const middle = (count - 1) / 2;

        order.sort((a, b) => Math.abs(a - middle) - Math.abs(b - middle));
    } else if (from === 'random') {
        for (let i = count - 1; i > 0; i--) {
            const other = Math.floor(Math.random() * (i + 1));

            [order[i], order[other]] = [order[other], order[i]];
        }
    }

    const result: number[] = [];

    order.forEach((position, rank) => (result[position] = rank));

    return result;
}

export function scramble(
    node: HTMLElement,
    {
        duration = 900,
        speed = 45,
        set = 'match',
        characters = '',
        from = 'start',
        keep = PUNCTUATION,
    }: ScrambleOptions = {},
): () => void {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return () => {};
    }

    const sets = [set].flat();

    const draw = (letter: string): string => {
        const pool = [
            ...(characters ||
                sets
                    .map((name) =>
                        name === 'match' ? matching(letter) : SETS[name],
                    )
                    .join('')),
        ];

        return pool[Math.floor(Math.random() * pool.length)];
    };

    const stays = (letter: string): boolean =>
        typeof keep === 'string'
            ? keep.includes(letter)
            : letter.search(keep) >= 0;

    const words = [...node.children].flatMap((element) => {
        const text = element.firstChild;

        if (!(element instanceof HTMLElement) || !(text instanceof Text)) {
            return [];
        }

        return [{ element, text, letters: [...text.data] }];
    });
    const total = words.reduce((sum, word) => sum + word.letters.length, 0);
    const rank = ranks(total, from);
    const widths = words.map(({ element }) => element.offsetWidth);
    const start = performance.now();
    let last = -Infinity;
    let frame = 0;

    words.forEach(({ element }, i) => {
        element.style.width = `${widths[i]}px`;
    });

    function stop() {
        cancelAnimationFrame(frame);

        for (const { element, text, letters } of words) {
            text.data = letters.join('');
            element.style.width = '';
        }
    }

    function tick(now: number) {
        const progress = Math.max(0, (now - start) / duration);

        if (progress >= 1) {
            stop();

            return;
        }

        if (now - last >= speed) {
            last = now;

            const settled = Math.floor(progress * total);
            let position = 0;

            for (const { text, letters } of words) {
                text.data = letters
                    .map((letter) =>
                        rank[position++] < settled || stays(letter)
                            ? letter
                            : draw(letter),
                    )
                    .join('');
            }
        }

        frame = requestAnimationFrame(tick);
    }

    tick(start);

    return stop;
}
