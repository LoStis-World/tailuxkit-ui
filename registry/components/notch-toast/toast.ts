import { toast, type ExternalToast } from 'svelte-sonner';
import NotchToast, {
    type NotchToastProps,
    type NotchToastType,
} from './notch-toast.svelte';

export type NotchToastOptions = Pick<
    NotchToastProps,
    'description' | 'action' | 'align'
> &
    Pick<
        ExternalToast,
        'id' | 'duration' | 'position' | 'important' | 'onDismiss'
    >;

export type NotchToastMessage =
    string | ({ title: string } & NotchToastOptions);

export type NotchToastPromise<T> = {
    loading: NotchToastMessage;
    success: NotchToastMessage | ((value: T) => NotchToastMessage);
    error: NotchToastMessage | ((reason: unknown) => NotchToastMessage);
};

function show(
    type: NotchToastType,
    title: string,
    { description, action, align, ...options }: NotchToastOptions = {},
): string | number {
    return toast[type](title, {
        duration: type === 'loading' ? Number.POSITIVE_INFINITY : 5000,
        ...options,
        description,
        component: NotchToast,
        componentProps: { type, title, description, action, align },
    });
}

function showMessage(
    type: NotchToastType,
    message: NotchToastMessage,
    id?: string | number,
): string | number {
    const { title, ...options } =
        typeof message === 'string' ? { title: message } : message;

    return show(type, title, { ...options, id: id ?? options.id });
}

function promise<T>(
    pending: Promise<T>,
    { loading, success, error }: NotchToastPromise<T>,
): Promise<T> {
    const id = showMessage('loading', loading);

    pending.then(
        (value) =>
            showMessage(
                'success',
                typeof success === 'function' ? success(value) : success,
                id,
            ),
        (reason: unknown) =>
            showMessage(
                'error',
                typeof error === 'function' ? error(reason) : error,
                id,
            ),
    );

    return pending;
}

export const notchToast = {
    success: (title: string, options?: NotchToastOptions) =>
        show('success', title, options),
    error: (title: string, options?: NotchToastOptions) =>
        show('error', title, options),
    warning: (title: string, options?: NotchToastOptions) =>
        show('warning', title, options),
    info: (title: string, options?: NotchToastOptions) =>
        show('info', title, options),
    loading: (title: string, options?: NotchToastOptions) =>
        show('loading', title, options),
    promise,
    dismiss: toast.dismiss,
};
