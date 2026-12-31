# Features sections

What a product does: a grid of points, bento cards, alternating rows, checklists, a fan of cards, metrics, a sticky list and keyboard shortcuts.

Grid fits a handful of short points, Alternating a few features with a picture each, Bento a mix of sizes and Sticky a long list. Technical products can show features as a Checklist, Metrics, Shortcuts or a Hub around the product.

All variants with live previews: https://tailuxkit.com/blocks/features

## Calm

### Grid (`features-grid`)

A section heading above a panel of short feature points. A light plate rests on the first point and glides to the one you point at. No JavaScript.

- The plate uses CSS anchor positioning. In browsers without it, each point gets its own background instead.
- Give an item an icon snippet to show your own icon in place of the dot.
- Three columns on wide screens, so a number of items in threes fills the panel.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-grid.json`

### Bento (`features-bento`)

A bento of feature cards with a large first card. Its week fills with bookings as you scroll, and the other cards show small drawn visuals. Any card can take a media snippet. No JavaScript.

- The first item is the large card; the rest are smaller cards of equal width. Five items fill two rows.
- Every card can take a media snippet for a screenshot or chart. The built-in visuals are decoration.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-bento.json`

### Alternating (`features-alternating`)

One row per feature with text and media switching sides. A line runs from each picture to the next as you scroll. Pass a media snippet per item or keep the placeholder. No JavaScript.

- Every second row puts its media first on wide screens. On phones text always comes before media.
- Pass a media snippet per item; without it the row shows a plain drawing that is hidden from screen readers.
- The line only shows from the lg breakpoint. It meets the middle of each picture, so keep the media as wide as its column.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-alternating.json`

## Bold

### Sticky (`features-sticky`)

A long feature list beside a heading that stays in view. A row of bars under the heading fills up, one bar per feature, as you scroll through the list. No JavaScript.

- The intro column is sticky from the lg breakpoint; on smaller screens it sits above the list and the bars are hidden.
- There is one bar for each item, and both fill at the same moment as the dot of that item.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-sticky.json`

## Playful

### Fan (`features-fan`)

A section heading above three large cards fanned out like a hand. Point at them and they line up one after another; on small screens they sit in a plain grid.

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

Groups of checked points in open rows, the group name on the left and its points beside it. The checks draw themselves as you scroll. Made for security, access or privacy pages. No JavaScript.

- Each group is a list, and each point inside it is a list item with its note, so screen readers announce how many points a group has.
- Three points a group fill a row from the sm breakpoint.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-checklist.json`

### Metrics (`features-metrics`)

A bento of metric cards: one figure very large on a dark card, scores as rings that fill when they scroll into view, more figures, a file tree and a list of checks. All content is props.

- The rings are decoration and hidden from screen readers. Each score is read as text after its label, for example Performance: 98.
- The rings fill when they scroll into view where the browser supports view timelines, and play once on load elsewhere.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-metrics.json`

### Shortcuts (`features-shortcuts`)

Features shown on a drawn keyboard. Point at a feature and its keys light up, or press the keys on your own keyboard. Below it stands each shortcut with a title and a line of text.

- Keys are kbd elements. Set sequence for keys pressed one after another, which puts "then" between them; otherwise a plus sign joins them.
- The drawn keyboard has the US layout and is hidden from screen readers. Keys it does not have still show in the list.
- Pressing a key only lights it up. It never blocks the shortcuts of your page.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-shortcuts.json`

### Hub (`features-hub`)

Your product as a tile in the middle, with thin lines running out to the feature cards on both sides. Hovering a card colors its line. No JavaScript.

- The first half of the items goes to the left, the rest to the right. Six items give three a side.
- The lines only show from the lg breakpoint. Below it the centre tile sits on top and the cards form a grid.
- The centre tile is decoration with text; the feature cards carry the h3 headings.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/features-hub.json`
