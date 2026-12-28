---
name: tailuxkit-design
description: Design rules from the tailuxkit registry for pages and sections built with Svelte 5 and Tailwind CSS 4. Use when designing or reviewing a landing page, section, card or layout, choosing spacing, type, color, depth or motion, or theming with tailuxkit design kits. Covers fluid spacing, type roles, tokens over hard-coded values, ring before shadow, honest content and how to borrow from inspiration without copying it.
---

# tailuxkit design rules

These are the design rules behind the tailuxkit registry (https://tailuxkit.com). They describe how to decide. Colors, fonts and radius come from your theme or a tailuxkit design kit. The code rules live in the separate `tailuxkit` skill.

When a project has its own design system, it wins. Read its tokens and existing sections first.

## Tokens

1. **Colors come from theme tokens, in OKLCH.** Use `primary`, `foreground`, `muted`, `border`, `destructive` and the other shadcn tokens instead of literal colors. A hard-coded color looks right in one theme and wrong in the next.
2. **Keep accents few.** One brand hue, plus a separate action color if the design needs one. Do not add a near-identical second blue or red next to the tokens.
3. **No private palette for one section.** A new section uses the global tokens, so a theme or kit change reaches it too.
4. **Radius comes from `--radius` and the scale derived from it.** Design kits set `--radius`; components follow it.
5. **Check every surface in light and dark mode.** Text keeps WCAG AA contrast (4.5:1) in both.

## Spacing and layout

1. **Spacing is fluid.** Use a `clamp()` scale for section and layout spacing instead of a stack of breakpoint paddings. The tailuxkit `spacing` item ships nine steps, `clamp-3xs` to `clamp-3xl`, as utilities such as `py-clamp-xl` and `gap-clamp-md`.
2. **Sections share one vertical rhythm.** In tailuxkit that is `py-clamp-xl` on each section.
3. **Width comes from one page container.** The `page-container` utility centers the content at `max-width: 100rem` (tunable through `--page-container`) with fluid inline padding.
4. **Prefer layouts that respond to their own space.** Container queries and `minmax(0, 1fr)` grid columns keep wide content from pushing past the viewport; viewport breakpoints handle the rest.
5. **One strong idea per section.** A quiet, text-led layout with one clear visual idea reads better than a section that tries several effects at once.

## Type

1. **Text inherits the page font.** Do not set a font per component.
2. **Display text uses the heading font.** Big headlines, figures, prices and quotes use `font-heading`, which a design kit can change.
3. **Monospace only for what is technical:** code, paths, file names, keys, prop types, install commands. Not as decoration, and not for labels, dates or numbers. Digits that must line up get `tabular-nums`.
4. **Headings go through one component and stay in order.** tailuxkit's `heading` item separates the visual size from the semantic level, so a small `h2` does not need a raw tag with copied classes.

## Depth and structure

1. **Ring before shadow.** A container gets a 1px ring or border first (for example `ring-foreground/10`). Use a shadow only when the element visibly floats above the page. In dark mode depth comes from lighter surfaces, because shadows barely show there.
2. **Depth comes from tonal steps** between `background`, `card` and `muted`.
3. **A major break is one hairline.** Use a 1px `border` rule between big parts of a page. No colored borders and no decorative section numbers such as 01, 02, 03.
4. **Never nest a card or block inside a link.** Make the card clickable with a stretched link: a `::after` on the link that covers the card.

## Motion

1. **Motion respects `prefers-reduced-motion`**, and CSS (`@starting-style`, `animation-timeline`) is preferred over JavaScript for it.
2. **Endless motion is opt-in.** Anything that moves on its own for more than five seconds needs a pause control (WCAG 2.2.2).
3. **No orchestrated entrance on reference pages.** Docs and other pages people read to look things up show their content at once.

## Content

1. **Show real things.** A demo is the real component, running, not a screenshot standing in for it.
2. **Never invent testimonials, customer logos, press quotes or usage numbers.** Leave a clear placeholder and tell the user what is missing.

## Section patterns

The `sections/` folder holds one file per kind of section, with every layout tailuxkit ships as a block: what it looks like, when to pick it, its notes and its install command. Open only the file for the section you are building. The commands are for Laravel: in SvelteKit put `sveltekit/` after `/r/`, in Astro `astro/`.

[header](sections/header.md), [announcement](sections/announcement.md), [hero](sections/hero.md), [services](sections/services.md), [schedule](sections/schedule.md), [features](sections/features.md), [product](sections/product.md), [scroll](sections/scroll.md), [cta](sections/cta.md), [newsletter](sections/newsletter.md), [pricing](sections/pricing.md), [stats](sections/stats.md), [testimonials](sections/testimonials.md), [logos](sections/logos.md), [faq](sections/faq.md), [gallery](sections/gallery.md), [blog](sections/blog.md), [steps](sections/steps.md), [comparison](sections/comparison.md), [contact](sections/contact.md), [portfolio](sections/portfolio.md), [team](sections/team.md), [footer](sections/footer.md), [error](sections/error.md), [auth](sections/auth.md).

Each file sorts its layouts by style: calm, bold, playful and technical. Pick the style that matches the tone of the page. You can build a layout yourself from its description, or install the block.

## Borrowing from inspiration

1. **Take the principle, never the piece.** Do not copy a reference's layout, text, images, names or code. Describe what makes it work (a footer that becomes a stage, a headline that runs into a form field) and build your own version of that idea.
2. **Each effect needs an idea of its own**, not a recolored version of someone else's.
3. **Build it CSS-first.** No CDN, no WebGL; JavaScript only where CSS cannot do it yet, and then as a lazy fallback.

## With tailuxkit design kits

1. **A kit is one class.** `kit-<name>` on an element, or on `<body>` for the whole page, sets the color tokens, `--radius` and the heading font for everything inside it. Kits with a heading web font fall back to a similar system font.
2. **Pick the matching surface material.** Each kit has a `kitSurface` entry for the `surface` recipe, so cards, buttons and fields get a material that suits the kit.
3. **Find kits through the MCP server** (`list-kits`, with `scheme: light` or `dark`) at `https://tailuxkit.com/mcp`.
