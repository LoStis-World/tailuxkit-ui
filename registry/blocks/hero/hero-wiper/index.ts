import Root, {
    type HeroWiperProps,
    type HeroWiperItemProps,
    type HeroWiperSlide,
    type HeroLink,
} from './hero-wiper.svelte';
import Item from './hero-wiper-item.svelte';

const HeroWiper = Object.assign(Root, { Root, Item });

export {
    Root,
    Item,
    HeroWiper,
    type HeroWiperProps,
    type HeroWiperItemProps,
    type HeroWiperSlide,
    type HeroLink,
};
export default HeroWiper;
