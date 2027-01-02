---
name: tailuxkit-design
description: Design rules from the tailuxkit registry for pages and sections built with Svelte 5 and Tailwind CSS 4. Use when designing or reviewing a landing page, section, card or layout, choosing spacing, type, color, depth or motion, or theming with tailuxkit design kits. Covers a quality bar against generic pages, telling a story down the page, fluid spacing, type roles, tokens over hard-coded values, ring before shadow, honest content and how to borrow from inspiration without copying it.
---

# tailuxkit design rules

These are the design rules behind the tailuxkit registry (https://tailuxkit.com). They describe how to decide. Colors, fonts and radius come from your theme or a tailuxkit design kit. The code rules live in the separate `tailuxkit` skill.

When a project has its own design system, it wins. Read its tokens and existing sections first.

## Quality bar

The goal is a page that looks expensive and does not look like a template. Check every section against these five points before you call it done.

1. **One focal point.** Decide what people should see first and make it clearly the largest, brightest or most detailed thing. Everything else gets quieter. Large type belongs to the heading and at most one other element; text in cards, lists and captions keeps the body size. A text-led layout with one visual idea beats a section that tries several effects at once.
2. **At most one special motion per section, and it has a job.** It shows a change, explains how something works or leads the eye to the focal point. If you cannot name its job, leave the section still.
3. **Fading in from below does not count as an idea.** Do not use it as a section's only effect. Move something that belongs to the content: a frame that opens, a line that draws itself, a number that follows the scroll.
4. **The details carry the look.** Edges meet and radii nest. Borders and light come from the same direction. Spacing follows the scale, headlines break in good places, and hover and focus states feel finished. Look at the seams up close, on a phone and in dark mode.
5. **Easy to use.** The defaults already look finished, with few settings on top. If it takes several props to look good, change the defaults.

## Story

A landing page is read from top to bottom, so plan it as one story before you design any section. This does not apply to docs and other pages people read to look things up.

1. **Write the story in one sentence first:** who the page is for, what bothers them, what changes, and what they do next. Every section carries one part of it.
2. **Give the page an arc.** The hero opens with a promise or a tension. The next sections show the problem, the turn, how it works and the proof. The call to action is the end of the story.
3. **Every section leads to the next.** It answers a question the one above raised and leaves a new one open. If you can swap two sections and nobody would notice, the order has no reason yet. If you can remove one without a gap, remove it.
4. **Scrolling moves the story forward.** Carry something through the page: a product, a picture, a line or a number that changes as the reader goes on. One thread is enough, and the text has to tell the story without it.
5. **Vary the pace.** Follow a dense section with a quiet one and save the strongest moment for the turn. A pinned scroll scene belongs there, not in every section.
6. **Tell it with true material.** Use the real product, real steps and real people. Leave a placeholder where something is missing.

## First screen and tools

1. **Fill the first screen with real material.** An empty area next to the headline looks unfinished. Show names, numbers or parts of the actual product there, and keep bars that sit next to each other on one scale.
2. **Heading, one sentence and the main button fit on a small laptop** (1366 × 650) without scrolling.
3. **A demo lets people try the real thing.** Changing one word or one color convinces more than a picture of the feature.
4. **Long navigation gets a filter.** `/` moves the cursor there, arrow keys walk the results, Enter opens one, Escape clears it. The current entry stays in view.
5. **Link the list and the page.** Hovering an entry outlines what it stands for, and hovering the page marks the entry.
6. **Side panels can be resized and hidden.** The handle also works with the keyboard, and the app remembers the width.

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

## Type

1. **Text inherits the page font.** Do not set a font per component.
2. **Display text uses the heading font.** Big headlines, figures, prices and quotes use `font-heading`, which a design kit can change.
3. **Monospace only for what is technical:** code, paths, file names, keys, prop types, install commands. Not as decoration, and not for labels, dates or numbers. Digits that must line up get `tabular-nums`.
4. **Headings go through one component and stay in order.** tailuxkit's `heading` item gives every level its size, and `display` makes an `h1` or `h2` larger.
5. **Sizes come from the design system, not from the section.** A section should look expensive through layout, surfaces, spacing, detail and motion, not through its own font sizes. Pick a `size` on `Button` and `Input` instead of adding `h-12`, `px-6` or `text-base`, and pick a heading level instead of writing `text-[clamp(...)]`. Body text inherits the size of the page. If a size looks wrong, change the component or the token, so every page changes with it. Two exceptions: a card title can step down with a token class such as `text-xl`, and type that is itself the picture, such as a large figure or a wordmark fitted to its container, can set its own size.

## Depth and structure

1. **Ring before shadow.** A container gets a 1px ring or border first (for example `ring-foreground/10`). Use a shadow only when the element visibly floats above the page. In dark mode depth comes from lighter surfaces, because shadows barely show there.
2. **Depth comes from tonal steps** between `background`, `card` and `muted`.
3. **A major break is one hairline.** Use a 1px `border` rule between big parts of a page. No colored borders and no decorative section numbers such as 01, 02, 03.
4. **Never nest a card or block inside a link.** Make the card clickable with a stretched link: a `::after` on the link that covers the card.

## Motion

1. **Motion respects `prefers-reduced-motion`**, and CSS (`@starting-style`, `animation-timeline`) is preferred over JavaScript for it.
2. **Endless motion is opt-in.** Anything that moves on its own for more than five seconds needs a pause control (WCAG 2.2.2).
3. **No orchestrated entrance on reference pages.** Docs and other pages people read to look things up show their content at once.
4. **Movement is smooth and settles.** Start with some speed and come to rest slowly, for example with `cubic-bezier(0.22, 1, 0.36, 1)`. No hard cuts and no jumps. Use a bounce only when the character of the design asks for it.
5. **What changes together moves together.** A picture and its text share one range and one curve, so they read as a single movement.
6. **Every frame in between has to look good.** People stop scrolling halfway. Stop the motion at a quarter, half and three quarters: no cut headlines, no empty areas, no two texts on top of each other.

## Content

1. **Show real things.** A demo is the real component, running, not a screenshot standing in for it.
2. **Never invent testimonials, customer logos, press quotes or usage numbers.** Leave a clear placeholder and tell the user what is missing.

## Section patterns

The `sections/` folder holds one file per kind of section, with every layout tailuxkit ships as a block: what it looks like, when to pick it, its notes and its install command. Open only the file for the section you are building. The commands are for Laravel: in SvelteKit put `sveltekit/` after `/r/`, in Astro `astro/`.

[header](sections/header.md), [announcement](sections/announcement.md), [hero](sections/hero.md), [services](sections/services.md), [schedule](sections/schedule.md), [content](sections/content.md), [features](sections/features.md), [product](sections/product.md), [scroll](sections/scroll.md), [cta](sections/cta.md), [newsletter](sections/newsletter.md), [pricing](sections/pricing.md), [stats](sections/stats.md), [testimonials](sections/testimonials.md), [logos](sections/logos.md), [faq](sections/faq.md), [gallery](sections/gallery.md), [blog](sections/blog.md), [steps](sections/steps.md), [comparison](sections/comparison.md), [contact](sections/contact.md), [portfolio](sections/portfolio.md), [team](sections/team.md), [footer](sections/footer.md), [error](sections/error.md), [auth](sections/auth.md), [dashboard](sections/dashboard.md), [profile](sections/profile.md), [comments](sections/comments.md).

Each file sorts its layouts by style: calm, bold, playful and technical. Pick the style that matches the tone of the page. You can build a layout yourself from its description, or install the block.

## Borrowing from inspiration

1. **Take the principle, never the piece.** Do not copy a reference's layout, text, images, names or code. Describe what makes it work (a footer that becomes a stage, a headline that runs into a form field) and build your own version of that idea.
2. **Each effect needs an idea of its own**, not a recolored version of someone else's.
3. **Build it CSS-first.** No CDN, no WebGL; JavaScript only where CSS cannot do it yet, and then as a lazy fallback.

## With tailuxkit design kits

1. **A kit is one class.** `kit-<name>` on an element, or on `<body>` for the whole page, sets the color tokens, `--radius` and the heading font for everything inside it. Kits with a heading web font fall back to a similar system font.
2. **Pick the matching surface material.** Each kit has a `kitSurface` entry for the `surface` recipe, so cards, buttons and fields get a material that suits the kit.
3. **Find kits through the MCP server** (`list-kits`, with `scheme: light` or `dark`) at `https://tailuxkit.com/mcp`.
