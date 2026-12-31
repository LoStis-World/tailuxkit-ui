/**
 * Writes the notes for the next release: what the registry gained, updated,
 * changed or lost since a tag. Prints nothing when no item is different.
 *
 *     node .github/scripts/release-notes.mjs [last tag]
 *
 * Without a tag it writes the text of the first release.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const SITE = 'https://tailuxkit.com';
const REPOSITORY = 'https://github.com/LoStis-World/tailuxkit-ui';
const UPDATE_GUIDE = `${SITE}/docs/installation#updating`;

/** Registry folders whose items have a page under /docs/<folder>/<name>. */
const DOCS_FOLDERS = ['components', 'filters', 'layout'];

const git = (...args) =>
    execFileSync('git', args, {
        encoding: 'utf8',
        maxBuffer: 64 * 1024 * 1024,
    });

const installable = (json) =>
    JSON.parse(json).items.filter((item) => item.files?.length);

const folderOf = (item) => item.files[0].path.split('/');

const count = (number, noun) => `${number} ${noun}${number === 1 ? '' : 's'}`;

function hrefOf(item) {
    const [, folder, category] = folderOf(item);

    if (folder === 'blocks') {
        return `${SITE}/blocks/${category}#${item.name}`;
    }

    if (item.name === 'seo') {
        return `${SITE}/docs/foundations/seo`;
    }

    return DOCS_FOLDERS.includes(folder)
        ? `${SITE}/docs/${folder}/${item.name}`
        : `${REPOSITORY}/blob/main/${item.files[0].path}`;
}

const titleOf = (item) =>
    (item.title ?? item.name).replaceAll(' — ', ' ').replace(/[[\]<>]/g, '');

const link = (item) => `[${titleOf(item)}](${hrefOf(item)})`;

const byTitle = (a, b) => titleOf(a).localeCompare(titleOf(b));

const section = (title, lines) =>
    lines.length ? [`## ${title}`, '', ...lines, ''] : [];

function firstRelease(items) {
    const amount = (folder) =>
        items.filter((item) => folderOf(item)[1] === folder).length;

    return [
        `The first release of the registry, with ${count(amount('blocks'), 'page block')} and ${count(amount('components'), 'component')}, plus effects and helpers.`,
        '',
        'From now on, each release lists what is new, updated, changed or removed since the one before.',
        '',
        `[How to update an item in your project](${UPDATE_GUIDE})`,
    ].join('\n');
}

function changesSince(tag, items) {
    const before = new Map(
        installable(git('show', `${tag}:registry.json`)).map((item) => [
            item.name,
            item,
        ]),
    );
    const names = new Set(items.map((item) => item.name));
    const touched = new Set(
        git('diff', '--name-only', '-z', tag, 'HEAD', '--', 'registry').split(
            '\0',
        ),
    );

    const added = items.filter((item) => !before.has(item.name));
    const known = items.filter((item) => before.has(item.name));
    const updated = known.filter(
        (item) =>
            item.meta?.updateNote &&
            (item.meta.updated !== before.get(item.name).meta?.updated ||
                item.meta.updateNote !==
                    before.get(item.name).meta?.updateNote),
    );
    const changed = known.filter(
        (item) =>
            !updated.includes(item) &&
            item.files.some((file) => touched.has(file.path)),
    );
    const removed = [...before.values()].filter(
        (item) => !names.has(item.name),
    );

    if (![added, updated, changed, removed].some((list) => list.length)) {
        return '';
    }

    const notes = Map.groupBy(
        updated.sort(byTitle),
        (item) => item.meta.updateNote,
    );

    return [
        ...section(
            'New',
            added.sort(byTitle).map((item) => `- ${link(item)}`),
        ),
        ...section(
            'Updated',
            [...notes].map(
                ([note, group]) => `- ${group.map(link).join(', ')}: ${note}`,
            ),
        ),
        ...section(
            'Removed',
            removed.sort(byTitle).map((item) => `- ${titleOf(item)}`),
        ),
        ...(changed.length
            ? [
                  '<details>',
                  `<summary>${count(changed.length, 'more item')} with smaller changes in the code</summary>`,
                  '',
                  changed.sort(byTitle).map(link).join(', '),
                  '',
                  '</details>',
                  '',
              ]
            : []),
        `[How to update an item in your project](${UPDATE_GUIDE})`,
    ].join('\n');
}

const tag = process.argv[2];
const items = installable(readFileSync('registry.json', 'utf8'));

process.stdout.write(tag ? changesSince(tag, items) : firstRelease(items));
