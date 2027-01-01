import Root, {
    type TextMotionEffect,
    type TextMotionProps,
    type TextMotionTrigger,
} from './text-motion.svelte';
import TextMotionGroup, {
    type TextMotionGroupProps,
} from './text-motion-group.svelte';
import { animateTexts, type TextMotionParts } from './animate-texts.js';

export {
    Root,
    Root as TextMotion,
    TextMotionGroup,
    animateTexts,
    type TextMotionEffect,
    type TextMotionGroupProps,
    type TextMotionParts,
    type TextMotionProps,
    type TextMotionTrigger,
};
export default Root;
