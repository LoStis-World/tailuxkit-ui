# Testimonials sections

Quotes from customers: masonry cards, rows that scroll past, a carousel, a spotlight quote, profile cards, a collage, ratings, paper notes and quotes pinned to a picture.

Grid holds many quotes; Spotlight, Portrait and Switch show one at a time. Results leads with a figure when the quote has one, and Rating adds the average score. One strong quote fills the width in Marker. Before and Diary show a change over time, and Pins ties quotes to spots in a picture. Use only real quotes.

All variants with live previews: https://tailuxkit.com/blocks/testimonials

## Calm

### Grid (`testimonials-grid`)

A very large heading above a wall of quotes that fills every row. The shortest quote is set in huge type on the primary color, and the tiles start rounder and smaller and close up as you scroll. Each quote is a figure with a blockquote and a caption; without a photo the caption shows initials. No JavaScript.

- Each quote is a figure with a blockquote and a caption; without a photo the caption shows initials.
- The shortest quote becomes the large tile if it has fewer than 45 characters. Without one that short, all tiles look the same.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-grid.json`

### Spotlight (`testimonials-spotlight`)

One customer at a time in the middle: a large round portrait with the quote below. The neighbors wait at the sides, small and gray, and grow into the middle as you flip or swipe. Built on the Carousel.

- Swiping works with CSS scroll snap alone. The arrow buttons need the Carousel script.
- Without view timelines, or with reduced motion, all portraits have the same size and every quote is visible.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-spotlight.json`

### Carousel (`testimonials-carousel`)

A looping carousel of quote cards with optional star ratings. The card in the middle stands at full size and the others shrink towards the sides, through a horizontal view-progress timeline in CSS. Heading and arrows share one row.

- The carousel loops. Cards away from the center shrink through a horizontal view timeline in CSS, only where the browser supports it and the visitor allows motion.
- Swiping works with CSS scroll snap alone; the arrow buttons need the Carousel script.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-carousel.json`

### Profiles (`testimonials-profiles`)

Tall portraits at different heights, each with the quote and the name below. The pictures open from the bottom edge as you scroll. No JavaScript.

- The portraits fill a 4:5 frame, so pass pictures with the face near the center. Without one the frame shows initials.
- From the md breakpoint the second and third column start lower. On small screens the profiles stand below each other.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-profiles.json`

### Rating (`testimonials-rating`)

The average score in huge type with a row of large stars that fills from the left as you scroll, the number of reviews and a link. The rated reviews run past beside it while the score stays in view. No JavaScript.

- The average is shown as a number with one decimal and read by screen readers; the large stars below it are hidden from them.
- From the lg breakpoint the score stays in view while the reviews scroll.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-rating.json`

### Switch (`testimonials-switch`)

A dark panel with the customer names as a list and one quote in larger type beside it. Picking a name fades the quote out and the next one in. Native radio buttons, no JavaScript.

- The names are radio buttons, so arrow keys move between quotes.
- All quotes share one grid cell, so the panel takes the height of the longest quote and does not jump when you switch.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-switch.json`

### Portrait (`testimonials-portrait`)

One quote at a time beside a large portrait, with a counter and arrows. The quotes cross-fade on radio buttons and CSS, so it works without JavaScript.

- Keyboard users tab to the group and switch with the arrow keys. The arrows on the slide are for the mouse and wrap around at the ends.
- Pass media or avatar for each portrait; without them the block shows a flat grey figure. The portrait is decoration and has an empty alt.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-portrait.json`

### Results (`testimonials-results`)

One customer result per row in huge type that takes on the primary color as you reach it, with the quote and the person beside it. No JavaScript.

- The result sits above the figure with the quote, so it is read first. Keep it to one or two short words or a number.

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

Two lines of customer quotes in large type that run past in opposite directions, each with a round photo and the name. Built on the Marquee. Pauses on hover and with a checkbox switch; neither needs JavaScript.

- The two rows pause on hover and with a checkbox switch, both without JavaScript.
- With reduced motion the rows stand still, scroll sideways by hand and the pause switch is hidden.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-marquee.json`

### Collage (`testimonials-collage`)

A large quote on the primary color with small quote cards that drift up as you scroll and settle, slightly tilted, over its lower edge. The last card is a speech bubble, and @handles in quotes are highlighted. No JavaScript.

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

One customer over time: short notes from the first day to a year later on a line that grows as you scroll, with the person beside it. No JavaScript.

- The person and heading stay in view on wide screens while the notes scroll past.
- All notes belong to one person. For several people, use Before or Grid.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-diary.json`

### Before (`testimonials-before`)

Each customer quoted twice: what they said before, and what they say now, side by side with the second one in the primary color. No JavaScript.

- Ask the same question both times, so the two answers can be compared.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/testimonials-before.json`
