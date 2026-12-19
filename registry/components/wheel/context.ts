import { createContext } from '@/lib/create-context.js';

export type WheelContext = {
    claimIndex(): number;
};

const context = createContext<WheelContext>(
    'wheel',
    'The Wheel parts must be used inside <Wheel.Root>',
);

export const setWheelContext = context.set;
export const getWheelContext = context.get;
