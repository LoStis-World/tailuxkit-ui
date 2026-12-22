import Root, { type EditorAttachmentsProps } from './editor-attachments.svelte';
import Button, {
    type EditorAttachmentsButtonProps,
} from './editor-attachments-button.svelte';

export {
    Attachment,
    EditorAttachments,
    type AttachmentChange,
    type AttachmentRejection,
    type AttachmentStatus,
    type AttachmentUpload,
    type EditorAttachmentsOptions,
} from './attachments.svelte.js';
export { Attachments, type AttachmentsExtensionOptions } from './extension.js';
export { optimizeImage, type OptimizeImageOptions } from './optimize-image.js';
export { Root, Root as EditorAttachmentsList, type EditorAttachmentsProps };
export { Button as EditorAttachmentsButton, type EditorAttachmentsButtonProps };
export { fileKind, fileExtension, type FileKind } from './file-kind.js';
export default Root;
