export function seedFromString(text: string): number {
    let hash = 0x811c9dc5;

    for (const character of text) {
        hash = Math.imul(hash ^ character.codePointAt(0)!, 0x01000193);
    }

    return hash >>> 0;
}

export function createRandom(seed: number): () => number {
    let state = seed;

    return () => {
        state = (state + 0x6d2b79f5) | 0;

        let mixed = Math.imul(state ^ (state >>> 15), 1 | state);

        mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed;

        return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
    };
}
