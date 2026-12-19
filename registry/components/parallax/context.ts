import { createOptionalContext } from '@/lib/create-context.js';

export type ParallaxContext = {
    mode: 'scroll' | 'mouse';
    range: number;
    readonly pointer: { x: number; y: number } | null;
};

const context = createOptionalContext<ParallaxContext>('parallax');

export const setParallaxContext = context.set;
export const getParallaxContext = context.get;
