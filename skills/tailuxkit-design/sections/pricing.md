# Pricing sections

What it costs: tiers, a single plan, a price by quantity, volume bands, a calculator, tickets and two ways to buy, some with a monthly and yearly switch.

Three plans fit Tiers, Sections, Divider or Raised; one plan fits Single. Prices that depend on quantity use Amount or Volume, once versus subscription uses Duo, and plans that build on each other use Ladder. Poster suits a single offer, Columns a loud page, and Ticket events and entry fees. Slider works out a usage price, and Breakdown shows what a price is made of. The monthly and yearly switches work with CSS alone.

All variants with live previews: https://tailuxkit.com/blocks/pricing

## Calm

### Tiers (`pricing-tiers`)

Three pricing plans side by side, one highlighted, with a monthly/yearly Segmented Control that switches the prices with CSS alone. Plans, labels and notes are props.

- The monthly and yearly prices switch with CSS :has(), so the toggle works before or without JavaScript. bind:period only reports the choice back.
- Set featured on one plan to lift it out of the row.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-tiers.json`

### Single (`pricing-single`)

One plan: feature list on the left, price, billing switch and call to action on the right. The monthly/yearly switch works with CSS alone.

- monthly and yearly are plain strings, so write the currency the way you want it shown.
- The billing switch works with CSS alone; bind:period only reports the choice back.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-single.json`

### Sections (`pricing-sections`)

Plans with the price in an inset panel and features in named groups, a full-width button with an arrow and an inverted highlighted plan. Monthly and yearly switch with CSS.

- Features are grouped under names inside each plan, so long feature lists stay readable.
- The highlighted plan is inverted. yearlyHint shows a short label such as Save 20% next to the yearly option.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-sections.json`

### Divider (`pricing-divider`)

Plans with a mark, price and button first, then the features under a labelled divider. A plan can show text instead of a price; the highlighted plan gets a soft glow. Monthly and yearly switch with CSS.

- A plan without a yearly price keeps its monthly text in both modes, so you can write Custom or Free there.
- Mark a plan as featured for the soft glow; badge adds a small label to it.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-divider.json`

### Duo (`pricing-duo`)

Two ways to buy in one frame, such as once or as a subscription, with an "or" mark between them. The second one is dark. No JavaScript.

- Both plans share the same props: name, price, period, description, features and a link.
- The dark plan uses the foreground color as its background and turns light in dark mode.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-duo.json`

### Inline (`pricing-inline`)

A heading with the monthly and yearly switch right beside it, followed by the plans as wide rows with amount, price and a button. The switch is the Segmented Control and swaps the prices with CSS alone.

- The switch sits next to the heading, not inside it, so the heading text stays clean for screen readers.
- Set featured on one plan for the border and the label. Every button gets the plan name as hidden text, so three buttons with the same label stay distinct.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-inline.json`

## Bold

### Raised (`pricing-raised`)

Three plans where the highlighted one sits in the accent color and reaches above the others. Plans without a yearly price keep one price. Monthly and yearly switch with CSS.

- The featured plan uses your primary color and gets more padding on wide screens, so it reaches above the others.
- Plans without a yearly price keep one price when the visitor switches to yearly.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-raised.json`

### Poster (`pricing-poster`)

One price set as large as the section allows, on a slab of the primary color, with a short list and a button below. No JavaScript.

- The price scales with the number of characters, so €29 and €1,290 both fit on one line.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-poster.json`

### Columns (`pricing-columns`)

Plans as columns of color from edge to edge, each one taller than the last, with the heading in the space above them. No JavaScript.

- Order the plans from small to large; the last one is the tallest.
- The section runs to the edges of the page, so place it outside a container with a maximum width.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-columns.json`

## Playful

### Ladder (`pricing-ladder`)

Plans as steps of a ladder, each card set in a little further. Every step lists only what it adds to the one below. No JavaScript.

- includesLabel takes {plan}, which is replaced with the name of the plan below. The indent per step is --ladder-step (1.5rem) and drops below sm.
- The last plan gets the filled button. The heading column is sticky from lg.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-ladder.json`

### Ticket (`pricing-ticket`)

Prices as admission tickets with a perforated stub. The stub is the link and starts to tear off when you point at it. No JavaScript.

- The whole stub is one link, so give every ticket its own link text.
- With reduced motion the stub stays in place.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-ticket.json`

## Technical

### Amount (`pricing-amount`)

One plan sized by quantity: a row of options such as bags or seats, and the price for the chosen one with its unit price and a note. Radio buttons and CSS, no JavaScript.

- The options are radio buttons in a fieldset with a visible legend; selected sets the one chosen at first.
- All prices are text you pass in, so the block does no maths and works with any currency or unit.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-amount.json`

### Volume (`pricing-volume`)

Volume pricing as a table of bands, each with its range, a small rising bar, the saving and the unit price, beside a heading and a quote button. No JavaScript.

- A real table with column and row headers, so screen readers read each price with its range.
- The small bars in each row are decoration; they fill up one step per band.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-volume.json`

### Slider (`pricing-slider`)

A price calculator: a slider sets the amount, and a table shows how much falls into each price band and what it adds up to.

- Each band has its own price, and only the units inside that band pay it. Going up a band never makes the total smaller.
- The last band is open-ended, so it needs no upTo.
- The total is only shown. Work out the real price on the server.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-slider.json`

### Breakdown (`pricing-breakdown`)

One price taken apart: a stack of layers, each as tall as its share, with what it pays for beside it. No JavaScript.

- The total is added up from the parts.
- Very small parts grow to fit their text, so their layer is taller than their share.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-breakdown.json`
