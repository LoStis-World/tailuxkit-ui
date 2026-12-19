import { createContext } from '@/lib/create-context.js';
import type { CarouselHandle } from './carousel.svelte.js';

export type CarouselAlign = 'start' | 'center' | 'end';
export type CarouselControls = 'always' | 'hover';

export type CarouselContext = {
    readonly loop: boolean;
    readonly align: CarouselAlign;
    readonly autoplay: number;
    readonly drag: boolean;
    readonly controls: CarouselControls;
    reduced(): boolean;
    count(): number;
    active(): number;
    canPrev(): boolean;
    canNext(): boolean;
    register(): number;
    unregister(id: number): void;
    position(id: number): number;
    setHandle(handle: CarouselHandle | null): void;
    setActive(index: number): void;
    setReach(canPrev: boolean, canNext: boolean): void;
    prev(): void;
    next(): void;
    goto(index: number): void;
};

const context = createContext<CarouselContext>(
    'carousel',
    'The Carousel parts must be used inside <Carousel.Root>',
);

export const setCarouselContext = context.set;
export const getCarouselContext = context.get;
