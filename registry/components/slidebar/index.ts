import Root, {
    type SlidebarProps,
    type SlidebarVariantProps,
    slidebar,
} from './slidebar.svelte';
import Trigger, { type SlidebarTriggerChild } from './slidebar-trigger.svelte';
import Header from './slidebar-header.svelte';
import Content from './slidebar-content.svelte';
import Footer from './slidebar-footer.svelte';
import type { SlidebarPosition } from './context.js';

export {
    Root,
    Trigger,
    Header,
    Content,
    Footer,
    Root as Slidebar,
    Trigger as SlidebarTrigger,
    Header as SlidebarHeader,
    Content as SlidebarContent,
    Footer as SlidebarFooter,
    slidebar,
    type SlidebarPosition,
    type SlidebarProps,
    type SlidebarVariantProps,
    type SlidebarTriggerChild,
};
