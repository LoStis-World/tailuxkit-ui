import Root, {
    type FileDropzoneProps,
    type FileDropzoneEdit,
    type FileDropzoneRejection,
    type FileDropzoneStatus,
} from './file-dropzone.svelte';

export { formatFileSize } from './format-file-size.js';
export { uploadFile, type UploadFileOptions } from './upload-file.js';
export {
    Root,
    Root as FileDropzone,
    type FileDropzoneProps,
    type FileDropzoneEdit,
    type FileDropzoneRejection,
    type FileDropzoneStatus,
};
export default Root;
