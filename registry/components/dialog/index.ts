import Root, { type DialogProps } from './dialog.svelte';
import Trigger, { type DialogTriggerChild } from './dialog-trigger.svelte';
import Content, {
    type DialogContentProps,
    dialogContent,
} from './dialog-content.svelte';
import Title from './dialog-title.svelte';
import Description from './dialog-description.svelte';
import Close, { type DialogCloseChild } from './dialog-close.svelte';

export {
    Root,
    Trigger,
    Content,
    Title,
    Description,
    Close,
    Root as Dialog,
    Trigger as DialogTrigger,
    Content as DialogContent,
    Title as DialogTitle,
    Description as DialogDescription,
    Close as DialogClose,
    dialogContent,
    type DialogProps,
    type DialogTriggerChild,
    type DialogContentProps,
    type DialogCloseChild,
};
