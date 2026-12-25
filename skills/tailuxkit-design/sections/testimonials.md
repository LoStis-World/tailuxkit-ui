# Testimonials sections

Quotes from customers: masonry cards, rows that scroll past, a carousel, a spotlight quote, profile cards, a collage, ratings, paper notes and quotes pinned to a picture.

Grid holds many quotes; Spotlight, Portrait and Switch show one at a time. Results leads with a figure when the quote has one, and Rating adds the average score. One strong quote fills the width in Marker. Before and Diary show a change over time, and Pins ties quotes to spots in a picture. Use only real quotes.

All variants with live previews: https://tailuxkit.com/blocks/testimonials

## Calm

### Grid (`testimonials-grid`)

A heading above quote cards in masonry columns. Each quote is a figure with a blockquote and a caption; without a photo the caption shows initials.

- The quotes flow into two or three masonry columns, so cards of different lengths fit without gaps.
- Each quote is a figure with a blockquote and a caption; without a photo the caption shows initials.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-grid.json`

### Spotlight (`testimonials-spotlight`)

One large quote at a time beside a portrait set in a grid of empty tiles, with arrow buttons to flip through. Built on the Carousel.

- Swiping works with CSS scroll snap alone. The arrow buttons need the Carousel script.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-spotlight.json`

### Carousel (`testimonials-carousel`)

A looping carousel of quote cards with optional star ratings. Cards away from the centre fade and shrink through a horizontal view-progress timeline in CSS.

- The carousel loops. Cards away from the centre fade and shrink through a horizontal view timeline in CSS, only where the browser supports it and the visitor allows motion.
- Swiping works with CSS scroll snap alone; the arrow buttons need the Carousel script.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-carousel.json`

### Profiles (`testimonials-profiles`)

Three glass cards over a soft glow, each led by a large round photo or initials, then name, role and quote.

- Each card leads with a large round photo; without one it shows initials.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-profiles.json`

### Rating (`testimonials-rating`)

The average score large beside the heading, with stars, the number of reviews and a link, then three rated review cards.

- The average is shown as a number with one decimal and read by screen readers; the stars beside it are hidden from them.
- Each review card is a figure with a blockquote and its caption.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-rating.json`

### Switch (`testimonials-switch`)

One large quote in a dark card with a row of name pills below. Picking a pill fades the quote out and the next one in. Native radio buttons, no JavaScript.

- The pills are radio buttons, so arrow keys move between quotes.
- All quotes share one grid cell, so the card takes the height of the longest quote and does not jump when you switch.
- On phones the pills show only the initials; the name stays readable for screen readers and in the caption.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-switch.json`

### Portrait (`testimonials-portrait`)

One quote at a time beside a large portrait, with a counter and arrows. The quotes cross-fade on radio buttons and CSS, so it works without JavaScript.

- Keyboard users tab to the group and switch with the arrow keys. The arrows on the slide are for the mouse and wrap around at the ends.
- Pass media or avatar for each portrait; without them the block shows a flat grey figure. The portrait is decoration and has an empty alt.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-portrait.json`

### Results (`testimonials-results`)

Quote cards that lead with a result: a large figure and what it means, then the quote and the person. No JavaScript.

- The result sits above the figure with the quote, so it is read first. Keep it short enough for one line at the card width.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-results.json`

## Bold

### Marker (`testimonials-marker`)

One quote across the full width in very large type, with the important words marked as if with a highlighter. No JavaScript.

- Put == before and after the words to mark, such as "It ==just works== for us".
- The marker is drawn on scroll where the browser supports animation-timeline. Everywhere else, and with reduced motion, it is there from the start.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-marker.json`

### Words (`testimonials-words`)

One word per customer in huge type. Opening a word shows the full quote below it, one at a time. Native details elements, no JavaScript.

- Only one word is open at a time. Browsers without support for details groups keep the others open.
- Use short words. Long ones wrap on phones.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-words.json`

### Slabs (`testimonials-slabs`)

Large quotes on full-width slabs of color that slide over each other as you scroll. CSS position: sticky, no JavaScript.

- Slabs stay in place 5rem below the top. Set --slabs-top if your header is higher or lower.
- On screens lower than 44rem the slabs scroll normally, so no text is covered before it can be read.
- An ancestor with overflow: hidden stops the slabs from sticking.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-slabs.json`

## Playful

### Marquee (`testimonials-marquee`)

Two rows of quote cards scrolling in opposite directions on the Marquee. Pauses on hover and with a checkbox switch; neither needs JavaScript.

- The two rows pause on hover and with a checkbox switch, both without JavaScript.
- With reduced motion the rows stand still, scroll sideways by hand and the pause switch is hidden.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-marquee.json`

### Collage (`testimonials-collage`)

Small quote cards stacked beside a large featured quote with a company wordmark. The last small card is a speech bubble, and @handles in quotes are highlighted.

- Words that start with @ in a quote are highlighted automatically.
- The last small card is drawn as a speech bubble.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-collage.json`

### Notes (`testimonials-notes`)

Short quotes on colored paper notes, taped up at slight angles. A note straightens and its corner folds over when you point at it. No JavaScript.

- The paper keeps its colors in every kit and in dark mode, with dark text on it.
- Keep quotes to about 80 characters, so all notes stay the same size.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-notes.json`

## Technical

### Pins (`testimonials-pins`)

A picture with numbered pins, and beside it what customers say about each spot. Pointing at a comment lights up its pin. No JavaScript.

- x and y place a pin in percent from the left and the top of the picture.
- The picture is cropped to 4:5, so set the pins on the cropped version.
- The numbers are decoration for the eye. Screen readers get an ordered list of quotes.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-pins.json`

### Diary (`testimonials-diary`)

One customer over time: short notes from the first day to a year later on a line, with the person beside it. No JavaScript.

- The person and heading stay in view on wide screens while the notes scroll past.
- All notes belong to one person. For several people, use Before or Grid.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-diary.json`

### Before (`testimonials-before`)

Each customer quoted twice: what they said before, and what they say now, side by side with the second one in the primary color. No JavaScript.

- Ask the same question both times, so the two answers can be compared.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-before.json`
