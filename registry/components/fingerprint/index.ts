import Root, { type FingerprintProps } from './fingerprint.svelte';

export {
    drawFingerprint,
    fingerprintPatterns,
    type FingerprintPattern,
} from './draw.js';
export { createRandom, seedFromString } from './seed.js';
export { Root, Root as Fingerprint, type FingerprintProps };
export default Root;
