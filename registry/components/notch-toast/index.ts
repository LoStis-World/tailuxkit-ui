import NotchToast, {
    type NotchToastAction,
    type NotchToastProps,
    type NotchToastType,
} from './notch-toast.svelte';
import {
    notchToast,
    type NotchToastMessage,
    type NotchToastOptions,
    type NotchToastPromise,
} from './toast.js';

export {
    NotchToast,
    notchToast,
    type NotchToastAction,
    type NotchToastMessage,
    type NotchToastOptions,
    type NotchToastPromise,
    type NotchToastProps,
    type NotchToastType,
};
export default notchToast;
