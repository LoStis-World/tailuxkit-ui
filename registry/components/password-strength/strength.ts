export type PasswordScore = 0 | 1 | 2 | 3 | 4;

const KNOWN =
    /password|passwort|qwerty|qwertz|azerty|letmein|welcome|iloveyou|admin|login|dragon|monkey|football|baseball|sunshine|princess|master|secret|hello/g;

const LOOKALIKES: Record<string, string> = {
    '@': 'a',
    '4': 'a',
    '3': 'e',
    '1': 'i',
    '!': 'i',
    '0': 'o',
    $: 's',
    '5': 's',
    '7': 't',
};

function shorten(text: string): string {
    let result = '';

    for (let i = 0; i < text.length; i++) {
        const step = text.charCodeAt(i) - text.charCodeAt(i - 1);
        const before = text.charCodeAt(i - 1) - text.charCodeAt(i - 2);

        if (i > 1 && step === before && Math.abs(step) <= 1) {
            continue;
        }

        result += text[i];
    }

    return result;
}

export function getPasswordStrength(
    password: string,
    known: string[] = [],
): PasswordScore {
    if (password === '') {
        return 0;
    }

    let plain = password
        .toLowerCase()
        .replace(/[@431!0$57]/g, (char) => LOOKALIKES[char]);
    let guessable = 0;

    for (const word of known) {
        const part = word.trim().toLowerCase();

        if (part.length > 2 && plain.includes(part)) {
            guessable += part.length - 1;
            plain = plain.replace(part, ' ');
        }
    }

    for (const [word] of plain.matchAll(KNOWN)) {
        guessable += word.length - 1;
    }

    const pool =
        (/[a-z]/.test(password) ? 26 : 0) +
        (/[A-Z]/.test(password) ? 26 : 0) +
        (/\d/.test(password) ? 10 : 0) +
        (/[^a-zA-Z\d]/.test(password) ? 33 : 0);
    const length = Math.max(1, shorten(password).length - guessable);
    const bits = length * Math.log2(pool);

    if (password.length < 8 || bits < 28) {
        return 1;
    }

    return bits < 48 ? 2 : bits < 66 ? 3 : 4;
}
