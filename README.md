<a href="https://tailuxkit.com">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.webp">
    <img src="assets/banner-light.webp" alt="tailuxkit: UI that runs on CSS. For Svelte 5 and Tailwind 4, in SvelteKit, Laravel and Astro.">
  </picture>
</a>

<p align="center">
  <a href="https://tailuxkit.com/docs"><b>Docs</b></a> ·
  <a href="https://tailuxkit.com/blocks"><b>Blocks</b></a> ·
  <a href="https://tailuxkit.com/builder"><b>Page builder</b></a> ·
  <a href="https://tailuxkit.com/docs/styles/kits"><b>Design kits</b></a> ·
  <a href="https://tailuxkit.com/docs/mcp"><b>MCP server</b></a>
</p>

Components, effects, design kits and page blocks for Svelte 5 and Tailwind 4,
installed through the shadcn-svelte CLI. Most items are plain CSS. Where a
browser lacks a feature, a small script loads for that one item.

## More than 300 page blocks

<a href="https://tailuxkit.com/blocks">
  <img src="assets/blocks.webp" alt="Nine tailuxkit blocks: five heroes, ticket prices, statistics, a picture gallery and testimonials on sticky notes.">
</a>

Heroes, pricing, galleries, scroll sections, footers and more. Most of them need
no JavaScript. [See them live](https://tailuxkit.com/blocks) or put a page
together in the [page builder](https://tailuxkit.com/builder) and take the
Svelte code with you.

## Install an item

Each item installs on its own. The CLI copies the source into your project, so
you can read and change it:

```bash
# SvelteKit
npx shadcn-svelte@latest add https://tailuxkit.com/r/sveltekit/accordion.json

# Laravel
npx shadcn-svelte@latest add https://tailuxkit.com/r/accordion.json

# Astro
npx shadcn-svelte@latest add https://tailuxkit.com/r/astro/accordion.json
```

Only the folder of the CSS files differs. Swap `accordion` for any item name from
the docs. Your project needs Svelte 5.56 or newer. The
[installation guide](https://tailuxkit.com/docs/installation) covers the setup,
and Astro has [its own guide](https://tailuxkit.com/docs/astro).

## Updates

The code in your project is yours and does not change on its own. The
[releases](https://github.com/LoStis-World/tailuxkit-ui/releases) list what is
new, updated or removed. For a message with each release, choose Watch, Custom
and Releases at the top of this page. The docs explain
[how to update an item](https://tailuxkit.com/docs/installation#updating)
without losing your own changes.

## One class changes the look

<a href="https://tailuxkit.com/docs/styles/kits">
  <img src="assets/kits.webp" alt="The same pricing block in six design kits: Harbor, Midnight, Candy, Newsprint, Terminal and Grove.">
</a>

This is the same pricing block six times. A design kit is a class that sets
colors and radius for everything inside it, and most kits set the heading font
too:

```svelte
<div class="kit-harbor">
    <PricingRaised />
</div>
```

## Use it from your coding agent

Claude Code, Cursor, VS Code and Codex can search the registry and read
component source through the MCP server. It is public and read-only, and needs no
account:

```bash
claude mcp add --transport http tailuxkit https://tailuxkit.com/mcp
```

[Setup for the other clients](https://tailuxkit.com/docs/mcp)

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
- `assets/`: the pictures on this page

This repository is a copy of the registry folder from the tailuxkit website
project and is updated automatically. Issues are welcome here. Pull requests
are read too, but they are carried over into the main project by hand, so they
are not merged directly.

## License

MIT, see [LICENSE](LICENSE). It covers the files in this repository except the
pictures in `assets/`. The tailuxkit website and its design are not part of it.
