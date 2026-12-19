import Root, {
    type PasswordRule,
    type PasswordStrengthProps,
} from './password-strength.svelte';

export { getPasswordStrength, type PasswordScore } from './strength.js';
export {
    Root,
    Root as PasswordStrength,
    type PasswordRule,
    type PasswordStrengthProps,
};
export default Root;
