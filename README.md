# tailuxkit

Components, effects, design kits and page blocks for Svelte 5 and Tailwind 4,
installed through the shadcn-svelte CLI. Most items are plain CSS. Where a
browser lacks a feature, a small script loads for that one item.

Website, docs and live examples: [tailuxkit.com](https://tailuxkit.com)

## Install an item

Each item installs on its own. The CLI copies the source into your project, so
you can read and change it:

```bash
npx shadcn-svelte@latest add https://tailuxkit.com/r/accordion.json
```

That URL is for Laravel. In SvelteKit use `/r/sveltekit/accordion.json`, in Astro
`/r/astro/accordion.json`; only the folder of the CSS files differs. Swap
`accordion` for any item name from the docs. Your project needs Svelte
5.56 or newer. The
[installation guide](https://tailuxkit.com/docs/installation) covers the setup.

## Use it from your coding agent

Claude Code, Cursor, VS Code and Codex can search the registry and read
component source through the MCP server at `https://tailuxkit.com/mcp`. It is
public and read-only, and needs no account. Setup:
[tailuxkit.com/docs/mcp](https://tailuxkit.com/docs/mcp).

Two agent skills cover the work around the items: `skills/tailuxkit/SKILL.md`
holds the Svelte 5 and Tailwind 4 code style tailuxkit follows, and
`skills/tailuxkit-design/SKILL.md` the design rules. Copy them to
`.claude/skills/` in your project, or let the MCP server hand them out with
the `get-code-style` and `get-design-rules` tools. Details:
[tailuxkit.com/docs/agent-skills](https://tailuxkit.com/docs/agent-skills).

## What is in this repository

- `registry/`: the source of every item, the same files the CLI installs
- `registry.json`: the manifest the shadcn-svelte CLI reads
- `skills/`: the code style and the design rules as agent skills

This repository is a copy of the registry folder from the tailuxkit website
project and is updated automatically. Issues are welcome here. Pull requests
are read too, but they are carried over into the main project by hand, so they
are not merged directly.

## License

MIT, see [LICENSE](LICENSE). It covers the files in this repository. The
tailuxkit website and its design are not part of it.
