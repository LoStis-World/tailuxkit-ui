import Root, {
    type CookieCategory,
    type CookieNoticeProps,
} from './cookie-notice.svelte';

export { readConsent, saveConsent, type CookieConsent } from './consent.js';
export {
    Root,
    Root as CookieNotice,
    type CookieCategory,
    type CookieNoticeProps,
};
export default Root;
