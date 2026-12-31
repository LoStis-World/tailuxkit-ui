# Logo cloud sections

Customer and partner logos: a row, a loop, a wall, groups with labels, a featured customer, case cards, a table and one large sentence.

Grid, Wall and Marquee show many logos; Tiers groups them into customers, integrations and investors. Featured and Cases put one customer first. Sentence works without logo files, and Table says what each customer uses the product for. Show only real customers.

All variants with live previews: https://tailuxkit.com/blocks/logos

## Calm

### Grid (`logos-grid`)

Customer or partner logos in a centered, wrapping row under a line that grows out from both sides of the title. Point at one logo and the others step back. No JavaScript.

- Each logo takes an image or falls back to a wordmark. The name becomes the image's alt text.
- Give a logo an href to make it a link.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-grid.json`

### Marquee (`logos-marquee`)

Large logos scrolling in a loop across the full width. A logo gets its full strength in the middle and is faint at the sides. A checkbox switch pauses them without JavaScript.

- The row pauses with a checkbox switch that needs no JavaScript. With reduced motion it stands still, scrolls sideways by hand and the switch is hidden.
- A mask makes the logos faint at the sides and strong in the middle. With reduced motion the mask is gone and every logo is at full strength.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-marquee.json`

### Wall (`logos-wall`)

Customer logos in an open grid without a frame. The fine lines between the cells draw themselves across the whole wall as you scroll. No JavaScript.

- Multiples of four fill the rows evenly. With other numbers the last row has empty cells.
- Each logo's name becomes the image's alt text.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-wall.json`

### Split (`logos-split`)

Heading, a sentence and a link on one side, the logos in two columns of soft tiles on the other. The columns slide past each other as you scroll. No JavaScript.

- Without src each logo shows its name next to a simple shape, so the block works before you have real logo files.
- The link is optional; leave it out and only the heading and text stay on the left.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-split.json`

### Tiers (`logos-tiers`)

Logos sorted into labeled rows, such as customers, integrations and investors. The first row is the largest, and the line above each row draws itself as you scroll. No JavaScript.

- Each group label is a small h3, so screen reader users can jump between the rows.
- The rows wrap, so a group can hold any number of logos. The first group is the largest; from the third group on the logos keep the smallest size.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-tiers.json`

### Featured (`logos-featured`)

One customer in a large dark card with its logo, a quote and who said it, in front of an oversized mark that turns as you scroll. The other logos stand in a row below. No JavaScript.

- The featured card is a figure with a blockquote and a figcaption for the person who said it.
- The card uses the foreground color as its background, so it turns light in dark mode. The oversized mark only shows when the featured customer has no src.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-featured.json`

### Cases (`logos-cases`)

Each customer as an open column with its logo, one large number and what it measures, linking to the full story. On hover or focus a dark fill rises through the column. No JavaScript.

- The whole column is one stretched link. Its text adds the customer name for screen readers, so three "Read the story" links stay distinct.
- Each column needs an href; the block has no plain variant without links.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-cases.json`

## Bold

### Sentence (`logos-sentence`)

Customer names as one large sentence, with the names standing out from the words around them. Names can be links. No JavaScript.

- Commas and the joining word are set for you. Change joiner for other languages.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-sentence.json`

## Playful

### Scatter (`logos-scatter`)

A heading in the middle with up to ten logo tiles scattered around it, each tilted a little. A tile straightens and lifts on hover or focus. No JavaScript.

- Up to ten logos are placed; further items are left out. Below the lg breakpoint the tiles wrap in rows under the heading.
- Pass src for an image or leave it out to show the name with a simple mark. With href the whole tile is the link.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-scatter.json`

### Reveal (`logos-reveal`)

A grid of logo tiles where each one moves up on hover or focus to show a short result for that customer. On touch screens the result is always visible. No JavaScript.

- The result text is always in the page, so screen readers read it with the name. It is only hidden visually on devices that can hover.
- With href the result becomes a link that covers the whole tile.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-reveal.json`

### Pills (`logos-pills`)

Customer names as pills with a round mark. Each pill opens out of its mark as you scroll, and a filled pill at the end stands for the rest. No JavaScript.

- A pill becomes a link when you pass href; the filled last pill can link too, or be left out.
- With src the image fills the round mark, so square icons work best.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-pills.json`

## Technical

### Table (`logos-table`)

Customers in a table with what they use the product for and since when. A name can be a logo and a link. No JavaScript.

- A real table with column and row headers.
- Give an item a src to show its logo in place of the name.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/logos-table.json`
