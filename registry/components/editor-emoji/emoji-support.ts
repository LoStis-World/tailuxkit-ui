let context: CanvasRenderingContext2D | null | undefined;

function draw() {
    if (context === undefined) {
        const canvas = document.createElement('canvas');
        canvas.width = 40;
        canvas.height = 40;
        context = canvas.getContext('2d', { willReadFrequently: true });

        if (context) {
            context.font =
                '28px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif';
            context.textBaseline = 'top';
        }
    }

    return context;
}

export function emojiShows(char: string, reference = '😀') {
    const ctx = draw();

    if (!ctx) {
        return true;
    }

    if (ctx.measureText(char).width > ctx.measureText(reference).width * 1.5) {
        return false;
    }

    ctx.clearRect(0, 0, 40, 40);
    ctx.fillStyle = '#000';
    ctx.fillText(char, 2, 4);

    const { data } = ctx.getImageData(0, 0, 40, 40);

    for (let i = 0; i < data.length; i += 4) {
        const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];

        if (a > 0 && (Math.abs(r - g) > 24 || Math.abs(g - b) > 24)) {
            return true;
        }
    }

    return false;
}

export function newestShownVersion(samples: [number, string][]) {
    let newest = 0;

    for (const [version, char] of samples) {
        if (version > newest && emojiShows(char)) {
            newest = version;
        }
    }

    return newest;
}
