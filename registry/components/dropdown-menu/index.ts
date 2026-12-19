import Root, { type DropdownMenuProps } from './dropdown-menu.svelte';
import Trigger, {
    type DropdownMenuTriggerChild,
} from './dropdown-menu-trigger.svelte';
import Content, {
    type DropdownMenuContentProps,
} from './dropdown-menu-content.svelte';
import Item, {
    type DropdownMenuItemProps,
    menuItem,
} from './dropdown-menu-item.svelte';
import Separator from './dropdown-menu-separator.svelte';
import Label from './dropdown-menu-label.svelte';

export {
    Root,
    Trigger,
    Content,
    Item,
    Separator,
    Label,
    Root as DropdownMenu,
    Trigger as DropdownMenuTrigger,
    Content as DropdownMenuContent,
    Item as DropdownMenuItem,
    Separator as DropdownMenuSeparator,
    Label as DropdownMenuLabel,
    menuItem,
    type DropdownMenuProps,
    type DropdownMenuTriggerChild,
    type DropdownMenuContentProps,
    type DropdownMenuItemProps,
};
