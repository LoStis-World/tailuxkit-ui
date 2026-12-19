import type { Snippet } from 'svelte';
import { createContext } from '@/lib/create-context.js';

export type AccordionIndicator = 'chevron' | 'plus' | 'none';

export type AccordionVariant = 'divided' | 'contained' | 'separated' | 'plain';

export type AccordionItemState = { open: boolean };

export type AccordionContext = {
    readonly variant: AccordionVariant;
    readonly name: string | undefined;
    readonly indicator: AccordionIndicator | Snippet<[AccordionItemState]>;
    readonly indicatorSide: 'start' | 'end';
    readonly numbered: boolean;
    readonly icon: Snippet | undefined;
    claimIndex: () => number;
    initiallyOpen: (index: number) => boolean;
};

const context = createContext<AccordionContext>('accordion', () => ({
    variant: 'divided',
    name: undefined,
    indicator: 'chevron',
    indicatorSide: 'end',
    numbered: false,
    icon: undefined,
    claimIndex: () => 0,
    initiallyOpen: () => false,
}));

export const setAccordionContext = context.set;
export const getAccordionContext = context.get;
