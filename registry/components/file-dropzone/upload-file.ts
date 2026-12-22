export type UploadFileOptions = {
    field?: string;
    headers?: Record<string, string>;
    signal?: AbortSignal;
    onprogress?: (percent: number) => void;
};

export function uploadFile(
    url: string,
    file: File,
    {
        field = 'file',
        headers = {},
        signal,
        onprogress,
    }: UploadFileOptions = {},
): Promise<string> {
    return new Promise((resolve, reject) => {
        const request = new XMLHttpRequest();
        const body = new FormData();

        const abort = () => request.abort();

        signal?.throwIfAborted();
        signal?.addEventListener('abort', abort);
        body.append(field, file);
        request.open('POST', url);
        request.setRequestHeader('Accept', 'application/json');

        for (const [name, value] of Object.entries(headers)) {
            request.setRequestHeader(name, value);
        }

        request.upload.onprogress = (event) => {
            if (event.lengthComputable) {
                onprogress?.((event.loaded / event.total) * 100);
            }
        };
        request.onload = () =>
            request.status >= 200 && request.status < 300
                ? resolve(request.responseText)
                : reject(new Error(`Upload failed with ${request.status}`));
        request.onerror = () => reject(new Error('Upload failed'));
        request.onabort = () =>
            reject(new DOMException('Upload cancelled', 'AbortError'));
        request.onloadend = () => signal?.removeEventListener('abort', abort);
        request.send(body);
    });
}
