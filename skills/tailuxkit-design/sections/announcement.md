# Announcement sections

News, a launch or an offer: a slim bar, a pill above the hero, a ticker, an event card, a release strip, a feed or a waitlist bar.

One message goes in a Bar, or in a Pill above the hero heading. Several short messages fit a Ticker, dates an Event card, and product news a Release strip or a Progress bar for a waitlist.

All variants with live previews: https://tailuxkit.com/blocks/announcement

## Calm

### Bar (`announcement-bar`)

A slim announcement bar with an optional tag and link, solid or subtle. An aside with its own accessible name; no JavaScript and no close button.

- The bar is an aside with its own name for screen readers. It has no close button; add one yourself if you need it.
- variant switches between solid and subtle.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/announcement-bar.json`

### Pill (`announcement-pill`)

A small pill-shaped link with a tag and an arrow, to sit above a hero heading. One link, no JavaScript.

- The whole pill is one link, so it holds only the tag, the message and the arrow.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/announcement-pill.json`

### Dismiss (`announcement-dismiss`)

A quiet announcement bar with a close button. Pass a storage key and the bar stays closed on later visits.

- With storageKey the choice is saved in localStorage. A bar the visitor closed before shows briefly on load until the page has hydrated.
- The close button is a real button with its own label, read out as "Dismiss announcement" by default.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/announcement-dismiss.json`

### Event (`announcement-event`)

An upcoming event as a ticket: a stub with month and day, the title, place and time, and a sign-up link that covers the whole ticket. The stub tears off a little under the pointer. No JavaScript.

- The date stub is a time element; pass the ISO date as date and the visible month and day separately.
- On phones the link shrinks to an arrow, and its label stays for screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/announcement-event.json`

### Cards (`announcement-cards`)

News on joined surfaces, the first one large in your primary color, each with a kind, a date, a title and a line of text, and a link to all news. No JavaScript.

- Each card links through its title, which covers the card. date is the machine-readable value for the time element, dateLabel what people see.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/announcement-cards.json`

### Feed (`announcement-feed`)

The last few updates on one muted panel: date, an optional tag and one line each, every row a link. For a dashboard, a sidebar or the end of a page. No JavaScript.

- The panel is an aside named by its own heading, so it shows up as a landmark with that name.
- Each row is one stretched link on its text; the date is a time element.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/announcement-feed.json`

## Bold

### Ticker (`announcement-marquee`)

A dark strip of short messages running past, built on Marquee, with a CSS-only pause button. Stands still under reduced motion.

- The messages run on the Marquee with a pause switch that works with CSS alone. With reduced motion the strip stands still.
- duration sets how long one loop takes, 40s by default.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/announcement-marquee.json`

## Playful

### Ribbon (`announcement-ribbon`)

A short announcement on a ribbon with notched ends, with a tag and a link. The whole ribbon is the link target. No JavaScript.

- The notches are a clip-path, which also cuts a focus ring; the link shows an underline on keyboard focus instead.
- It is an aside named after the tag, so screen readers can skip it.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/announcement-ribbon.json`

## Technical

### Release (`announcement-release`)

A release strip with the version number, two or three highlights as a short list and a link to the full changelog. No JavaScript.

- The highlights are a real list, so screen readers announce how many there are.
- On wide screens everything sits in one row; below md the version, the list and the link stack.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/announcement-release.json`

### Progress (`announcement-progress`)

A dark bar for a beta or waitlist with a progress line that shows how many places are taken, the numbers written out, and a sign-up link. No JavaScript.

- The progress line is decoration; the numbers next to it are text, with the unit added for screen readers.
- value is clamped between 0 and max, so the line never overflows.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/announcement-progress.json`
