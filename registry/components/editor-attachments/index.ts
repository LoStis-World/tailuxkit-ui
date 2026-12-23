import Root, { type EditorAttachmentsProps } from './editor-attachments.svelte';
import Button, {
    type EditorAttachmentsButtonProps,
} from './editor-attachments-button.svelte';
import View, {
    type EditorAttachmentsViewProps,
} from './editor-attachments-view.svelte';

export {
    Attachment,
    EditorAttachments,
    type AttachmentChange,
    type AttachmentRejection,
    type AttachmentStatus,
    type AttachmentUpload,
    type EditorAttachmentsOptions,
    type SavedAttachment,
    safeUrl,
} from './attachments.svelte.js';
export { Attachments, type AttachmentsExtensionOptions } from './extension.js';
export { optimizeImage, type OptimizeImageOptions } from './optimize-image.js';
export { Root, Root as EditorAttachmentsList, type EditorAttachmentsProps };
export { Button as EditorAttachmentsButton, type EditorAttachmentsButtonProps };
export { View as EditorAttachmentsView, type EditorAttachmentsViewProps };
export {
    fileKind,
    fileExtension,
    isPicture,
    type FileKind,
    type NamedFile,
} from './file-kind.js';
export default Root;
