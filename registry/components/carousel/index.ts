import Root, { type CarouselProps } from './carousel.svelte';
import Content, { type CarouselContentProps } from './carousel-content.svelte';
import Item, { type CarouselItemProps } from './carousel-item.svelte';
import Previous, {
    carouselControl,
    type CarouselControlProps,
    type CarouselControlChild,
} from './carousel-previous.svelte';
import Next from './carousel-next.svelte';
import Dots, { type CarouselDotsProps } from './carousel-dots.svelte';
import type { CarouselAlign, CarouselContext } from './context.js';

export {
    Root,
    Content,
    Item,
    Previous,
    Next,
    Dots,
    Root as Carousel,
    Content as CarouselContent,
    Item as CarouselItem,
    Previous as CarouselPrevious,
    Next as CarouselNext,
    Dots as CarouselDots,
    carouselControl,
    type CarouselProps,
    type CarouselContentProps,
    type CarouselItemProps,
    type CarouselControlProps,
    type CarouselControlChild,
    type CarouselDotsProps,
    type CarouselAlign,
    type CarouselContext,
};
