import Root, { heading } from './heading.svelte';
import Label, { headingLabel } from './heading-label.svelte';
import type {
    HeadingLevel,
    HeadingAccent,
    HeadingEffect,
} from './heading.svelte';
import type {
    HeadingLabelSize,
    HeadingLabelVariant,
} from './heading-label.svelte';

const Heading = Object.assign(Root, { Label });

export {
    Root,
    Heading,
    Label,
    heading,
    headingLabel,
    type HeadingLevel,
    type HeadingAccent,
    type HeadingEffect,
    type HeadingLabelSize,
    type HeadingLabelVariant,
};
export default Heading;
