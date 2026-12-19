import Root, {
    type AccordionProps,
    type AccordionVariantProps,
    accordion,
} from './accordion.svelte';
import Item, { type AccordionItemProps } from './accordion-item.svelte';
import type {
    AccordionIndicator,
    AccordionItemState,
    AccordionVariant,
} from './context.js';

export {
    Root,
    Item,
    Root as Accordion,
    Item as AccordionItem,
    accordion,
    type AccordionIndicator,
    type AccordionVariant,
    type AccordionProps,
    type AccordionVariantProps,
    type AccordionItemProps,
    type AccordionItemState,
};
