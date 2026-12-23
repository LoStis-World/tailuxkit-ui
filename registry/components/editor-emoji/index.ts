import Root, { type EditorEmojiProps } from './editor-emoji.svelte';
import Suggestions, {
    type EditorEmojiSuggestionsProps,
} from './editor-emoji-suggestions.svelte';
import Button, {
    type EditorEmojiButtonProps,
} from './editor-emoji-button.svelte';

export {
    EditorEmoji,
    emojiGroupIds,
    shortcodePattern,
    type EmojiGroupId,
    type CustomEmoji,
    type EditorEmojiOptions,
    type EmojiGroup,
    type EmojiItem,
} from './emoji.svelte.js';
export {
    Emoji,
    pickSuggestion,
    type EmojiExtensionOptions,
} from './extension.js';
export { emojiShows } from './emoji-support.js';
export { Root, Root as EditorEmojiPicker, type EditorEmojiProps };
export {
    Suggestions as EditorEmojiSuggestions,
    type EditorEmojiSuggestionsProps,
};
export { Button as EditorEmojiButton, type EditorEmojiButtonProps };
export default Root;
