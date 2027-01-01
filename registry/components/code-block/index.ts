import Root, { type CodeBlockProps } from './code-block.svelte';
import Text, {
    type CodeBlockTextProps,
    type HighlightedCode,
} from './code-block-text.svelte';

export {
    Root,
    Root as CodeBlock,
    Text,
    Text as CodeBlockText,
    type CodeBlockProps,
    type CodeBlockTextProps,
    type HighlightedCode,
};
export default Root;
