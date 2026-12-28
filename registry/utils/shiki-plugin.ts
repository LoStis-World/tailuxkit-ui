import { readFile } from 'node:fs/promises';
import { createHighlighter } from 'shiki';
import type { Highlighter, ShikiTransformer } from 'shiki';
import { normalizePath } from 'vite';
import type { EnvironmentModuleNode, Plugin } from 'vite';

const QUERY = '?shiki';
const PREFIX = '\0shiki:';

const LIGHT_THEME = 'github-light-default';
const DARK_THEME = 'github-dark-default';

const LANGS = [
    'svelte',
    'typescript',
    'javascript',
    'bash',
    'json',
    'css',
    'html',
    'php',
    'astro',
] as const;

const EXT_TO_LANG: Record<string, string> = {
    svelte: 'svelte',
    ts: 'typescript',
    mts: 'typescript',
    js: 'javascript',
    mjs: 'javascript',
    json: 'json',
    jsonc: 'json',
    css: 'css',
    html: 'html',
    php: 'php',
    astro: 'astro',
    sh: 'bash',
    bash: 'bash',
};

const NOTATION =
    /\s*(?:\/\/|\/\*|<!--|#)\s*\[!code (\+\+|--|highlight)(?::(\d+))?\]\s*(?:\*\/|-->)?\s*$/;

const MARK_CLASS: Record<string, string> = {
    '++': 'diff add',
    '--': 'diff remove',
    highlight: 'highlighted',
};

function langFromPath(path: string): string {
    const ext = path.split('.').pop()?.toLowerCase() ?? '';

    return EXT_TO_LANG[ext] ?? 'text';
}

function readMarks(source: string): {
    lines: string[];
    marks: Map<number, string>;
} {
    const lines: string[] = [];
    const marks = new Map<number, string>();

    for (const line of source.split('\n')) {
        const match = line.match(NOTATION);

        if (!match) {
            lines.push(line);
            continue;
        }

        const rest = line.slice(0, match.index);

        for (let offset = 0; offset < Number(match[2] ?? 1); offset++) {
            marks.set(lines.length + 1 + offset, MARK_CLASS[match[1]]);
        }

        if (rest.trim() !== '') {
            lines.push(rest);
        }
    }

    return { lines, marks };
}

function markLines(marks: Map<number, string>): ShikiTransformer {
    return {
        name: 'tailuxkit:marks',
        line(node, line) {
            const mark = marks.get(line);

            if (mark) {
                this.addClassToHast(node, mark);
            }
        },
    };
}

export type ShikiOptions = {
    prepare?: (source: string, path: string) => string;
};

export function shiki({ prepare }: ShikiOptions = {}): Plugin {
    let highlighterPromise: Promise<Highlighter> | undefined;

    const getHighlighter = (): Promise<Highlighter> => {
        highlighterPromise ??= createHighlighter({
            themes: [LIGHT_THEME, DARK_THEME],
            langs: [...LANGS],
        });

        return highlighterPromise;
    };

    const sources = new Map<string, Set<string>>();

    return {
        name: 'shiki',
        enforce: 'pre',

        async resolveId(source, importer) {
            if (!source.endsWith(QUERY)) {
                return null;
            }

            const resolved = await this.resolve(
                source.slice(0, -QUERY.length),
                importer,
                { skipSelf: true },
            );

            if (!resolved) {
                return null;
            }

            const realPath = resolved.id.split('?')[0];

            return PREFIX + Buffer.from(realPath).toString('base64url');
        },

        async load(id) {
            if (!id.startsWith(PREFIX)) {
                return null;
            }

            const filePath = Buffer.from(
                id.slice(PREFIX.length),
                'base64url',
            ).toString('utf8');

            const key = normalizePath(filePath);

            if (!sources.has(key)) {
                sources.set(key, new Set());
            }

            sources.get(key)?.add(id);

            const raw = (await readFile(filePath, 'utf8')).replace(
                /\r\n/g,
                '\n',
            );
            const source = (prepare?.(raw, key) ?? raw).replace(/\s+$/, '');
            const { lines, marks } = readMarks(source);
            const lang = langFromPath(filePath);
            const highlighter = await getHighlighter();

            const html = highlighter.codeToHtml(lines.join('\n'), {
                lang,
                themes: { light: LIGHT_THEME, dark: DARK_THEME },
                defaultColor: false,
                transformers: [markLines(marks)],
            });

            const code = lines
                .filter((_, index) => marks.get(index + 1) !== 'diff remove')
                .join('\n');

            return `export default ${JSON.stringify({ html, code, lang })};`;
        },

        hotUpdate({ file, modules }) {
            const ids = sources.get(normalizePath(file));

            if (!ids) {
                return;
            }

            const graph = this.environment.moduleGraph;

            return [
                ...modules,
                ...[...ids]
                    .map((id) => graph.getModuleById(id))
                    .filter((mod): mod is EnvironmentModuleNode =>
                        Boolean(mod),
                    ),
            ];
        },
    };
}
