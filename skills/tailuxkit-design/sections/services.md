# Services sections

What you offer: rows that unfold, open or sharpen, huge numbers, tabs, an index, bento cards and panels that widen.

A few services with detail work as Tabs, Hover or Expand. Many services read best as an Index or a Menu. Fold, Preview and Numbers give an agency page a bold list; Bento suits services that can be shown as small drawings.

All variants with live previews: https://tailuxkit.com/blocks/services

## Calm

### Hover (`services-hover`)

A list of services where each row opens on hover or keyboard focus: the row shifts, an accent bar appears and a panel with more text and three pictures unfolds. Pure CSS with grid-template-rows; rows stay open on touch screens and for rows without a link.

- Hover effects only apply on devices with a fine pointer. On touch screens every row stays open so the text and pictures stay reachable.
- A row opens on keyboard focus of its link as well. Rows without a link stay open, because nothing in them can take focus.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-hover.json`

### Focus (`services-focus`)

A list of services where the row in the middle of the screen is sharp, while the rows above and below blur and fade. Pure CSS on animation-timeline.

- The blur only runs where the browser supports animation-timeline and the visitor allows motion. Everywhere else every row stays sharp.
- Blurred rows ignore the mouse; only the row near the middle of the screen takes clicks. The last row turns sharp and clickable once it is fully in view, because it never reaches the middle. Keyboard users reach every row, and a focused row turns sharp.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-focus.json`

### Tabs (`services-tabs`)

Services as tabs down the side. The chosen name sits on a surface that glides along and flows with rounded corners into the panel with its picture, description, duration, deliverables and link. Radio buttons and CSS, no JavaScript.

- The tabs are radio buttons in a fieldset, so arrow keys move between services. On phones the details open below the list.
- All panels share one cell, so the block keeps its height when you switch.
- Without image the picture field is flat grey.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-tabs.json`

## Bold

### Fold (`services-fold`)

A huge heading over an ordered list of services. Each row unfolds like a sheet of paper as it scrolls into view, with a picture beside the text. Built on CSS scroll-driven animations with a lazy fallback; with reduced motion the rows lie flat.

- Each row unfolds while it enters the screen and is fully open once it is completely in view, so the last row also opens at the end of the page.
- With reduced motion, and before the fallback script has loaded, the rows lie flat and open.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-fold.json`

### Preview (`services-preview`)

Services as large words beside one picture. On hover or keyboard focus the other words turn grey and the picture moves level with the word and rolls on to the matching one. CSS only.

- The picture follows up to eight services. Later ones still work as links, but the picture stays on the first.
- On phones and touch screens every row shows its own small picture instead, because there is no hover.
- Services without a link react to the pointer only, because nothing in them can take focus.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-preview.json`

### Numbers (`services-numbers`)

Numbered services with an oversized number beside each one. On wide screens the number is sticky inside its row, so the next row pushes it away as you scroll. No JavaScript and no scroll timeline, only position: sticky.

- The rolling numbers are position: sticky only, from the md breakpoint. Below it each number sits above its row.
- Each row has a minimum height on wide screens so the number has room to stay in place before the next row pushes it out.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-numbers.json`

### Expand (`services-expand`)

Tall panels side by side; the one you point at or tab to grows to three times the width and shows its description. Stacked and fully open on phones. Pure CSS.

- The first panel is open until another one is hovered or focused, using stacked group-not-has variants instead of a nested :has().
- With reduced motion the panels change width without a transition. The descriptions are always in the markup, only hidden visually while a panel is narrow.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-expand.json`

## Playful

### Menu (`services-menu`)

Services set like a menu: grouped into courses, each with a dotted line to its starting price and a short line below. No JavaScript.

- Each course is a description list with the service as term and price and description as details. The dotted line is a pseudo-element and is not read.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-menu.json`

### Flip (`services-flip`)

Service cards that turn over when you point at them or tab to their link: a picture, name and teaser on the front, the description, deliverables and a link on the back. Pure CSS.

- On devices that cannot hover the cards do not turn; front and back sit one above the other. Screen readers always read both sides.
- The back turns towards you when its link has focus, so keyboard users see what they are on. With reduced motion the card turns without a transition.
- Without image the picture field is flat grey.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-flip.json`

### Folders (`services-folders`)

Services as a drawer of folders with slanted tabs. Each folder slides over the last one as you scroll, and the tabs stay side by side so you always see all of them. Position sticky, no JavaScript.

- The folders stick on screens from 768px wide and 44rem high. Below that they scroll normally, so long text is never cut off.
- Set --folders-top on the block when your header is taller or shorter than the space of 6rem above the folders.
- The tabs share one row, so four or five services with short tab names work best.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-folders.json`

### Shuffle (`services-shuffle`)

Services as a stack of cards. Pick one from the list and its card slides out of the stack and lands on top, while the others move back a step. Each card holds a price, what is included and a link.

- The list is a set of radio buttons, so arrow keys move between services. Cards under the top one are hidden from screen readers and cannot be focused.
- With reduced motion the chosen card is put on top without the slide.
- Without image the picture field is flat grey.

JavaScript: required. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-shuffle.json`

## Technical

### Index (`services-index`)

Every service in one typographic index, grouped into columns by discipline with a count above each. Linked rows draw a line and show an arrow on hover. No JavaScript.

- Each discipline is an h3 with a list below it; the count is written out from the number of services.
- A service without href is plain text, so you can list things that have no page yet.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-index.json`

### Bento (`services-bento`)

Services as bento cards of different widths, each topped by a small drawing made from plain elements: a bar chart, a type specimen, a browser window or a floor plan. A colored card at the end asks for a call. No JavaScript.

- The drawings are built from divs and CSS, not images, and are hidden from screen readers. Each one moves a little on hover, unless reduced motion is on.
- visual picks the drawing per card: chart, type, screen or plan.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/services-bento.json`
