import { SvelteMap } from 'svelte/reactivity';
import { getStorageItem, setStorageItem } from '@/lib/storage.js';
import { emojiShows, newestShownVersion } from './emoji-support.js';

export type CustomEmoji = {
    shortcode: string;
    src: string;
    name?: string | null;
    keywords?: string;
};

export type EmojiItem = {
    id: string;
    name: string;
    shortcode: string;
    keywords: string;
    char?: string;
    src?: string;
    tones?: string[];
};

export type EmojiGroup = {
    id: string;
    label: string;
    items: EmojiItem[];
};

export const emojiGroupIds = [
    'smileys',
    'people',
    'nature',
    'food',
    'travel',
    'activities',
    'objects',
    'symbols',
    'flags',
] as const;

export type EmojiGroupId = (typeof emojiGroupIds)[number];

export type EditorEmojiOptions = {
    groups?: EmojiGroupId[];
    custom?: CustomEmoji[];
    customLabel?: string;
    recentLabel?: string;
    maxRecent?: number;
    storageKey?: string | false;
    hideUnsupported?: boolean;
};

export const shortcodePattern = /^[a-z0-9_]{2,32}$/;

let counter = 0;

const shortcodeOf = (name: string) =>
    name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_|_$/g, '');

export class EditorEmoji {
    readonly options: Required<Omit<EditorEmojiOptions, 'custom'>>;
    groups = $state<EmojiGroup[]>([]);
    custom = $state<EmojiItem[]>([]);
    recentIds = $state<string[]>([]);
    tone = $state(0);
    loading = $state(false);
    suggestion = $state<{ from: number; to: number; query: string } | null>(
        null,
    );
    highlighted = $state(0);
    readonly listboxId = `editor-emoji-${++counter}`;
    #byId = new SvelteMap<string, EmojiItem>();
    #byShortcode = new SvelteMap<string, EmojiItem>();
    #loaded: Promise<void> | undefined;
    #custom: EmojiItem[] = [];

    constructor(options: EditorEmojiOptions = {}) {
        this.options = {
            customLabel: 'Custom',
            recentLabel: 'Recently used',
            maxRecent: 24,
            storageKey: 'editor-emoji',
            hideUnsupported: true,
            groups: [...emojiGroupIds],
            ...options,
        };
        this.setCustom(options.custom ?? []);

        const saved = this.options.storageKey
            ? getStorageItem(this.options.storageKey)
            : null;

        if (saved) {
            try {
                const { recent, tone } = JSON.parse(saved);
                this.recentIds = Array.isArray(recent)
                    ? recent.filter((id) => typeof id === 'string')
                    : [];
                this.tone =
                    Number.isInteger(tone) && tone >= 0 && tone <= 5 ? tone : 0;
            } catch {
                this.recentIds = [];
            }
        }
    }

    get loaded() {
        return this.groups.length > 0;
    }

    get suggestions() {
        return this.suggestion ? this.search(this.suggestion.query, 8) : [];
    }

    get recent() {
        return this.recentIds
            .map((id) => this.#byId.get(id))
            .filter((item): item is EmojiItem => !!item);
    }

    setCustom(custom: CustomEmoji[]) {
        for (const item of this.#custom) {
            this.#byId.delete(item.id);
            this.#byShortcode.delete(item.shortcode);
        }

        this.#custom = custom
            .filter((emoji) => shortcodePattern.test(emoji.shortcode))
            .map((emoji) => ({
                id: `:${emoji.shortcode}:`,
                name: emoji.name ?? emoji.shortcode.replaceAll('_', ' '),
                shortcode: emoji.shortcode,
                keywords: emoji.keywords ?? '',
                src: emoji.src,
            }));

        for (const item of this.#custom) {
            this.#byId.set(item.id, item);
            this.#byShortcode.set(item.shortcode, item);
        }

        this.custom = this.#custom;
    }

    load() {
        this.#loaded ??= this.#load();

        return this.#loaded;
    }

    async #load() {
        this.loading = true;

        const { emojiGroups } = await import('./emoji-data.js');
        const samples: [number, string][] = [];

        for (const [, , rows] of emojiGroups) {
            for (const [char, , , version] of rows) {
                if (!samples.some(([seen]) => seen === version)) {
                    samples.push([version, char]);
                }
            }
        }

        const hide = this.options.hideUnsupported;
        const newest = hide ? newestShownVersion(samples) : Infinity;
        const flags = !hide || emojiShows('🇩🇪');

        this.groups = this.options.groups
            .filter((id) => flags || id !== 'flags')
            .flatMap((id) => emojiGroups.filter((group) => group[0] === id))
            .map(([id, label, rows]) => ({
                id,
                label,
                items: rows
                    .filter(([, , , version]) => version <= newest)
                    .map(([char, name, keywords, , tones]) => {
                        const item: EmojiItem = {
                            id: char,
                            char,
                            name,
                            shortcode: shortcodeOf(name),
                            keywords,
                            tones,
                        };

                        this.#byId.set(item.id, item);

                        if (!this.#byShortcode.has(item.shortcode)) {
                            this.#byShortcode.set(item.shortcode, item);
                        }

                        return item;
                    }),
            }));
        this.loading = false;
    }

    find(shortcode: string) {
        return this.#byShortcode.get(shortcode);
    }

    search(query: string, limit = Infinity) {
        const words = query
            .toLowerCase()
            .split(/[\s_:]+/)
            .filter(Boolean);

        if (!words.length) {
            return [];
        }

        const scored: [number, EmojiItem][] = [];

        for (const item of [
            ...this.custom,
            ...this.groups.flatMap((group) => group.items),
        ]) {
            const name = `${item.shortcode} ${item.name.toLowerCase()}`;
            const all = `${name} ${item.keywords}`;

            if (!words.every((word) => all.includes(word))) {
                continue;
            }

            const score = item.shortcode.startsWith(words[0])
                ? 0
                : words.every((word) => name.includes(word))
                  ? 1
                  : 2;
            scored.push([score, item]);
        }

        return scored
            .sort(([a], [b]) => a - b)
            .slice(0, limit)
            .map(([, item]) => item);
    }

    display(item: EmojiItem) {
        return (this.tone && item.tones?.[this.tone - 1]) || item.char || '';
    }

    use(item: EmojiItem) {
        this.recentIds = [
            item.id,
            ...this.recentIds.filter((id) => id !== item.id),
        ].slice(0, this.options.maxRecent);
        this.#save();
    }

    setTone(tone: number) {
        this.tone = tone;
        this.#save();
    }

    #save() {
        if (this.options.storageKey) {
            setStorageItem(
                this.options.storageKey,
                JSON.stringify({ recent: this.recentIds, tone: this.tone }),
            );
        }
    }
}
