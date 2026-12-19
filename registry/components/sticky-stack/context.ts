import { createContext } from '@/lib/create-context.js';

export type StickyStackContext = {
    readonly top: string;
    readonly offset: string;
    claimIndex(): number;
};

const context = createContext<StickyStackContext>(
    'sticky-stack',
    '<StickyStack.Item> must be used inside <StickyStack>',
);

export const setStickyStackContext = context.set;
export const getStickyStackContext = context.get;
