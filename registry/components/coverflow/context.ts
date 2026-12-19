import { createContext } from '@/lib/create-context.js';

export type CoverflowMode = 'step' | 'glide';
export type CoverflowDirection = 'cw' | 'ccw';

export type CoverflowContext = {
    readonly mode: CoverflowMode;
    readonly loop: boolean;
    reduced(): boolean;
    count(): number;
    active(): number;
    canPrev(): boolean;
    canNext(): boolean;
    register(): number;
    unregister(id: number): void;
    position(id: number): number;
    prev(): void;
    next(): void;
    goto(index: number): void;
};

const context = createContext<CoverflowContext>(
    'coverflow',
    'The Coverflow parts must be used inside <Coverflow.Root>',
);

export const setCoverflowContext = context.set;
export const getCoverflowContext = context.get;
