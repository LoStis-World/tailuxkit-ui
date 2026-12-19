import Root from './tilt-card.svelte';
import Layer, { type TiltCardLayerProps } from './tilt-card-layer.svelte';

export { requestGyroscopePermission } from './tilt-card.svelte';
export {
    Root,
    Layer,
    Root as TiltCard,
    Layer as TiltCardLayer,
    type TiltCardLayerProps,
};
export default Root;
