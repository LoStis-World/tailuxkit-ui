import Root, { type PopoverProps } from './popover.svelte';
import Trigger, { type PopoverTriggerChild } from './popover-trigger.svelte';
import Content, {
    type PopoverAlign,
    type PopoverContentChild,
    type PopoverContentProps,
    type PopoverSide,
    popoverContent,
} from './popover-content.svelte';

export {
    Root,
    Trigger,
    Content,
    Root as Popover,
    Trigger as PopoverTrigger,
    Content as PopoverContent,
    popoverContent,
    type PopoverProps,
    type PopoverTriggerChild,
    type PopoverContentChild,
    type PopoverContentProps,
    type PopoverSide,
    type PopoverAlign,
};
