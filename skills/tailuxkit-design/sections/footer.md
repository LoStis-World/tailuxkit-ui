# Footer sections

The last section of a page: link columns, one line, a floating card, a newsletter, a call to action, your name across the page, a picture behind frosted glass or one big sentence.

Columns holds many links and Simple a few. Call to action and Newsletter keep asking at the end; Wordmark, Statement and Scene close the page with one strong element.

All variants with live previews: https://tailuxkit.com/blocks/footer

## Calm

### Columns (`footer-columns`)

A footer with one large line about you, columns of links and a bottom row with copyright and legal links. Each link group is a labeled nav.

- Each link column and the legal row is its own nav labeled with its title, so screen reader users can tell them apart.
- The copyright year is worked out when the page renders; pass copyright to write your own line.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-columns.json`

### Simple (`footer-simple`)

A one-row footer: brand, links and copyright, stacked on small screens.

- Brand, links and copyright sit in one row on wide screens and stack on small ones.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-simple.json`

### Call to action (`footer-cta`)

A footer made of two joined surfaces: a large call to action with a rating and a button, then brand, four link columns and social icons.

- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect.
- Each link column is a nav labeled with its title. Social links are icons only and need a label each.
- rating is plain text, so write the score and the source the way you want them shown.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-cta.json`

### Contact (`footer-contact`)

A footer that leads with the ways to reach you, such as visit, call and write, each on its own surface with a short note. A row with brand, links and copyright below. No JavaScript.

- The channels are a description list. A channel with href links through its value, and the link covers the whole card; use tel: and mailto: links for phone and email.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-contact.json`

## Bold

### Card (`footer-card`)

A dark panel with a call to action and the brand name set large. The name rises from behind a light card that holds brand, social icons, link columns and a legal row.

- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect.
- The large name is decoration and hidden from screen readers. Set wordmark to your name.
- Social links are icons only, so each one needs a label; it becomes the link's aria-label.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-card.json`

### Newsletter (`footer-newsletter`)

A newsletter card in the primary color reaching over the top of the footer, with a native form and room for a picture, then link columns and a contact column with tel: and mailto: links.

- A picture in the media snippet fills the left side of the card, or the top of it on small screens. Without media the card has text and form only.
- The newsletter card is a native form with a visually hidden label. Set action, method and name for your newsletter service.
- Phone and email in contact become tel and mailto links.
- error shows a message under the field and marks it invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-newsletter.json`

### Wordmark (`footer-wordmark`)

Brand, link columns and a legal row, closed by the name across the full width, filled either with a dot screen whose dots grow or with a color gradient that slides in from the left as the footer scrolls into view.

- fill sets how the name is filled: halftone for a dot screen whose dots grow, or a gradient that slides in from the left.
- The fill animates as the footer scrolls into view and is complete at the end of the page. The large name is decoration and hidden from screen readers.
- accent colors the dots under the pointer in the primary color. It only works with the halftone fill.
- cut ends the footer before the letters do, so the name looks like it sinks into the edge of the page.
- In browsers with text-fit (Chrome 150+) the name fills the width exactly; elsewhere a width estimate per character sizes it.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-wordmark.json`

### Scene (`footer-scene`)

The footer on a full-width picture, with brand, link columns and the legal row on a frosted panel. The picture comes from your media snippet.

- The picture comes from your media snippet and fills the whole footer. The links sit on a frosted panel so they stay readable on it.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-scene.json`

### Rising glow (`footer-rise`)

A dark, centered footer with one large line and your email as a button, on a fine grid with glowing crossings. A color glow rises from the bottom edge as the footer scrolls into view.

- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect.
- The glow and the dots use your primary color. Set --rise-glow for another color and --rise-cell for the size of the grid.
- The footer stays dark in light mode.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-rise.json`

### Statement (`footer-statement`)

A footer that opens with one large sentence ending in your email address as a link, then a single row with brand, links, copyright and legal links. No JavaScript.

- Main links and legal links are two navs with their own labels.
- The email address may break at any character, but only when it does not fit on its line.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-statement.json`

## Playful

### Stretch (`footer-stretch`)

Brand, link columns and a legal row. Below them the name hangs from a line across the full width, and each letter grows down to its own length as the footer scrolls into view.

- shape sets which letters grow longest: wave for the middle, stairs for the end, mixed for an uneven row.
- stretch is how much longer the longest letter can get, in letter heights. The space is reserved from the start, so nothing moves around it.
- The name is set in capitals, is decoration and is hidden from screen readers. With reduced motion the letters stand at their full length.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-stretch.json`

### Photo letters (`footer-letters`)

Brand, link columns and a legal row above the name in large letters. Each letter turns into a photo under the pointer and comes back a moment later.

- Letters return after a short delay, so a quick move across the name leaves a trail of photos.
- Touch screens have no hover. There the name arrives as photos, and the letters roll in one by one once it is fully on screen.
- images repeat when the name has more letters than pictures. Without images the letters turn into your primary color. The name and its photos are decoration and hidden from screen readers.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-letters.json`

### Tab (`footer-tab`)

A dark footer panel with a tab cut into its top right corner, where a back-to-top link sits on the page background. Brand, link columns and a legal row inside. Built on the Section Tab utility, no JavaScript.

- The tab sits --tab-end from the right edge of the panel, by default far enough in to clear the rounded corner; the link reads the same variable, so change it in one place. --tab-w, --tab-h and --tab-r set the size.
- top links to #top by default. Give your page an element with that id, or pass null to leave the tab empty.
- The panel stays dark in both themes. Each link column is a nav named by its title.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/footer-tab.json`
