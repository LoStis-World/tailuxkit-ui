import { on } from 'svelte/events';
import { drawCover, layer } from '@/lib/canvas-image.js';

export type ImageColor = {
    color: string;
    red: number;
    green: number;
    blue: number;
    light: boolean;
};

type Bucket = {
    weight: number;
    red: number;
    green: number;
    blue: number;
    count: number;
};

const SAMPLE = 48;

function channel(value: number): number {
    const v = value / 255;

    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
}

export function getImageColor(image: HTMLImageElement): ImageColor | null {
    if (!image.complete || !image.naturalWidth) {
        return null;
    }

    const sample = layer(SAMPLE, SAMPLE);

    if (!sample) {
        return null;
    }

    drawCover(sample, image, SAMPLE, SAMPLE);

    let data: Uint8ClampedArray;

    try {
        data = sample.getImageData(0, 0, SAMPLE, SAMPLE).data;
    } catch {
        return null;
    }

    const buckets = new Map<number, Bucket>();

    for (let i = 0; i < data.length; i += 4) {
        if (data[i + 3] < 128) {
            continue;
        }

        const [red, green, blue] = [data[i], data[i + 1], data[i + 2]];
        const key = ((red >> 4) << 8) | ((green >> 4) << 4) | (blue >> 4);
        const chroma =
            (Math.max(red, green, blue) - Math.min(red, green, blue)) / 255;
        const bucket = buckets.get(key) ?? {
            weight: 0,
            red: 0,
            green: 0,
            blue: 0,
            count: 0,
        };

        bucket.weight += 0.05 + chroma;
        bucket.red += red;
        bucket.green += green;
        bucket.blue += blue;
        bucket.count += 1;
        buckets.set(key, bucket);
    }

    let best: Bucket | undefined;

    for (const bucket of buckets.values()) {
        if (!best || bucket.weight > best.weight) {
            best = bucket;
        }
    }

    if (!best) {
        return null;
    }

    const red = Math.round(best.red / best.count);
    const green = Math.round(best.green / best.count);
    const blue = Math.round(best.blue / best.count);
    const luminance =
        0.2126 * channel(red) +
        0.7152 * channel(green) +
        0.0722 * channel(blue);

    return {
        color: `rgb(${red} ${green} ${blue})`,
        red,
        green,
        blue,
        light: luminance > 0.179,
    };
}

export function imageColor(node: HTMLElement): (() => void) | undefined {
    const image =
        node instanceof HTMLImageElement ? node : node.querySelector('img');

    if (!image) {
        return undefined;
    }

    function apply() {
        const found = getImageColor(image!);

        if (!found) {
            return;
        }

        node.style.setProperty('--image-color', found.color);
        node.style.setProperty(
            '--image-color-foreground',
            found.light ? 'black' : 'white',
        );
        node.dataset.imageTone = found.light ? 'light' : 'dark';
    }

    apply();

    const off = on(image, 'load', apply);

    return () => {
        off();
        node.style.removeProperty('--image-color');
        node.style.removeProperty('--image-color-foreground');
        delete node.dataset.imageTone;
    };
}
