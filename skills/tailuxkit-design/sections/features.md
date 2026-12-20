# Features sections

What a product does: a grid of points, bento cards, alternating rows, checklists, a fan of cards, metrics, a sticky list and keyboard shortcuts.

Grid fits a handful of short points, Alternating a few features with a picture each, Bento a mix of sizes and Sticky a long list. Technical products can show features as a Checklist, Metrics, Shortcuts or a Hub around the product.

All variants with live previews: https://tailuxkit.com/blocks/features

## Calm

### Grid (`features-grid`)

A section heading above a grid of short feature points, three columns on wide screens. Items show a number or an icon snippet.

- Give an item an icon snippet to replace its number with your own icon.
- The grid has three columns on wide screens; plan the number of items in threes.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-grid.json`

### Bento (`features-bento`)

A section heading above five feature cards in the Bento Grid features layout. Any card can take a media snippet for a screenshot or chart.

- The card shapes come from the Bento Grid features layout, so the order of the items decides which card is large.
- Every card can take a media snippet for a screenshot or chart. The built-in visuals are decoration.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-bento.json`

### Alternating (`features-alternating`)

One row per feature with text and media switching sides, an eyebrow and an optional link. Pass a media snippet per item or keep the placeholder.

- Every second row puts its media first on wide screens. On phones text always comes before media.
- Pass a media snippet per item; without it the row shows a sample list that is hidden from screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-alternating.json`

## Bold

### Sticky (`features-sticky`)

A long list of numbered features beside a heading that stays in view, with the feature count set large underneath it. No JavaScript.

- The intro column is sticky from the lg breakpoint; on smaller screens it sits above the list.
- The large count is worked out from the number of items and hidden from screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-sticky.json`

## Playful

### Fan (`features-fan`)

A section heading beside three cards fanned out like a hand. Point at them and they line up one after another; on small screens they sit in a plain grid.

- The fan and the line-up are CSS. Browsers without sibling-index() load a small script that numbers the cards instead.
- On small screens the cards sit in a plain grid without the fan.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-fan.json`

### Scenes (`features-scenes`)

A bento of feature cards, each with a small scene drawn in HTML and CSS above its text: a week calendar, chat bubbles, a payment card, a sync and a bar chart. The scenes move a little on hover. No JavaScript and no images.

- Pick a scene per item: calendar, reminder, payment, sync or chart. The scenes take the primary and muted colors of your theme.
- The first card is twice as wide from the lg breakpoint; five items fill two rows.
- Scenes are aria-hidden, so the title and text have to say what the feature does.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-scenes.json`

### Notch (`features-notch`)

Feature cards with a round bite in the top edge that holds an arrow, a number or your icon. The whole card is one link. Cut with a CSS mask, no JavaScript.

- The notch is cut out with a mask, so the background shows through, also on a picture or a gradient.
- With href the whole card is one link and the arrow turns on hover and keyboard focus. Without it the circle shows the number of the card.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-notch.json`

## Technical

### Checklist (`features-checklist`)

Three cards, each with a title, a sentence and a checklist of points with a short note. Made for security, access or privacy pages.

- Each card is a list, and each point inside it is a list item with its note, so screen readers announce how many points a card has.
- The cards sit in three columns from the md breakpoint and stack below it.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-checklist.json`

### Metrics (`features-metrics`)

A bento of metric cards: scores as rings that fill when they scroll into view, two large figures, a file tree and a row of checked chips. All content is props; the rings are CSS only and hidden from screen readers, which read each score as text.

- The rings are decoration and hidden from screen readers. Each score is read as text after its label, for example Performance: 98.
- The rings fill when they scroll into view where the browser supports view timelines, and play once on load elsewhere.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-metrics.json`

### Shortcuts (`features-shortcuts`)

Features shown as keyboard shortcuts: each cell has its keys as keycaps, a title and a line of text, in a grid with fine dividers. No JavaScript.

- Keys are kbd elements. Set sequence for keys pressed one after another, which puts "then" between them; otherwise a plus sign joins them.
- The grid has one column on phones, two from sm and three from lg.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-shortcuts.json`

### Hub (`features-hub`)

Your product as a tile in the middle, with thin lines running out to the feature cards on both sides. Hovering a card colors its line. No JavaScript.

- The first half of the items goes to the left, the rest to the right. Six items give three a side.
- The lines only show from the lg breakpoint. Below it the centre tile sits on top and the cards form a grid.
- The centre tile is decoration with text; the feature cards carry the h3 headings.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-hub.json`
