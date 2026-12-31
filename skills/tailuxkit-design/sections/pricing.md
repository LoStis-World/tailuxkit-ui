# Pricing sections

What it costs: tiers, a single plan, a price by quantity, volume bands, a calculator, tickets and two ways to buy, some with a monthly and yearly switch.

Three plans fit Tiers, Sections, Divider or Raised; one plan fits Single. Prices that depend on quantity use Amount or Volume, once versus subscription uses Duo, and plans that build on each other use Ladder. Poster suits a single offer, Columns a loud page, and Ticket events and entry fees. Slider works out a usage price, and Breakdown shows what a price is made of. The monthly and yearly switches work with CSS alone.

All variants with live previews: https://tailuxkit.com/blocks/pricing

## Calm

### Tiers (`pricing-tiers`)

Pricing plans on one shared surface, with the recommended one raised as a card. A monthly/yearly Segmented Control rolls the prices over with CSS alone. Plans, labels and notes are props.

- The monthly and yearly prices switch with CSS :has(), so the toggle works before or without JavaScript. bind:period only reports the choice back.
- Set featured on one plan to raise it as a card. Name, price, button and features line up across the plans.
- Set effect to one of the Action Button effects, such as swap, to give every button here the same hover effect. An effect set on a single button wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-tiers.json`

### Single (`pricing-single`)

One plan: features between fine lines on the left, a large price, billing switch and call to action on the right. The monthly/yearly switch rolls the price over with CSS alone.

- monthly and yearly are plain strings, so write the currency the way you want it shown.
- The billing switch works with CSS alone; bind:period only reports the choice back.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect. An effect set on the link itself wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-single.json`

### Sections (`pricing-sections`)

Plans with the price in an inset panel and features in named groups that line up across the plans, a full-width button with an arrow and an inverted highlighted plan. Monthly and yearly roll over with CSS.

- Features are grouped under names inside each plan. Give every plan its groups in the same order and they line up across the row on large screens.
- The highlighted plan is inverted. yearlyHint shows a short label such as Save 20% next to the yearly option.
- Set effect to one of the Action Button effects, such as swap, to give every button here the same hover effect. An effect set on a single button wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-sections.json`

### Divider (`pricing-divider`)

Plans as columns between fine lines, with the features under a labeled divider. A plan can show text instead of a price; the highlighted plan is tinted from the top. Monthly and yearly roll over with CSS.

- A plan without a yearly price keeps its monthly text in both modes, so you can write Custom or Free there.
- Mark a plan as featured for the tint and the line on top; badge adds a small label to it.
- Set effect to one of the Action Button effects, such as swap, to give every button here the same hover effect. An effect set on a single button wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-divider.json`

### Duo (`pricing-duo`)

Two ways to buy in one frame, such as once or as a subscription, with an "or" mark between them. The second one is dark. No JavaScript.

- Both plans share the same props: name, price, period, description, features and a link.
- The dark plan uses the foreground color as its background and turns light in dark mode.
- Set effect to one of the Action Button effects, such as swap, to give every button here the same hover effect. An effect set on a single button wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-duo.json`

### Inline (`pricing-inline`)

A heading with the monthly and yearly switch right beside it, followed by the plans as wide rows with amount, price and a button. The featured row is filled with the primary color. The switch rolls the prices over with CSS alone.

- The switch sits next to the heading, not inside it, so the heading text stays clean for screen readers.
- Set featured on one plan for the filled row and the label. Every button gets the plan name as hidden text, so three buttons with the same label stay distinct.
- Set effect to one of the Action Button effects, such as swap, to give every button here the same hover effect. An effect set on a single button wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-inline.json`

## Bold

### Raised (`pricing-raised`)

Plans where the highlighted one sits in the accent color, overlaps its neighbors and reaches above them. Plans without a yearly price keep one price. Monthly and yearly roll over with CSS.

- The featured plan uses your primary color and gets more padding on wide screens, so it reaches above the others.
- Plans without a yearly price keep one price when the visitor switches to yearly.
- Set effect to one of the Action Button effects, such as swap, to give every button here the same hover effect. An effect set on a single button wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-raised.json`

### Poster (`pricing-poster`)

One price set as large as the section allows, on a slab of the primary color, with a short list and a button below. No JavaScript.

- The price scales with the number of characters, so €29 and €1,290 both fit on one line.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect. An effect set on the link itself wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-poster.json`

### Columns (`pricing-columns`)

Plans as columns of color from edge to edge, each one taller than the last, with the heading in the space above them. No JavaScript.

- Order the plans from small to large; the last one is the tallest.
- The section runs to the edges of the page, so place it outside a container with a maximum width.
- Set effect to one of the Action Button effects, such as swap, to give every button here the same hover effect. An effect set on a single button wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-columns.json`

## Playful

### Ladder (`pricing-ladder`)

Plans as steps of a ladder, each card set in a little further. Every step lists only what it adds to the one below, and on large screens the steps pile up while you scroll. No JavaScript.

- includesLabel takes {plan}, which is replaced with the name of the plan below. The indent per step is --ladder-step (1.5rem) and drops below sm.
- From lg and a window height of 48rem the steps stick below each other. Name, price and button stay visible in the pile.
- The last plan gets the filled button. The heading column is sticky from lg.
- Set effect to one of the Action Button effects, such as swap, to give every button here the same hover effect. An effect set on a single button wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-ladder.json`

### Ticket (`pricing-ticket`)

Prices as admission tickets with a perforated stub. The stub is the link and starts to tear off when you point at it. No JavaScript.

- The whole stub is one link, so give every ticket its own link text.
- With reduced motion the stub stays in place.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-ticket.json`

## Technical

### Amount (`pricing-amount`)

One plan sized by quantity: a row of options such as bags or seats with a gliding marker, and the price for the chosen one in large type with its unit price and a note. Radio buttons and CSS, no JavaScript.

- The options are radio buttons in a fieldset with a visible legend; selected sets the one chosen at first.
- All prices are text you pass in, so the block does no maths and works with any currency or unit.
- The marker glides with anchor positioning. Browsers without it move the marker at once.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect. An effect set on the link itself wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-amount.json`

### Volume (`pricing-volume`)

Volume pricing as a table of bands, each with its range, the saving and the unit price in a row whose tint deepens from band to band, beside a heading and a quote button. No JavaScript.

- A real table with column and row headers, so screen readers read each price with its range.
- The tint is worked out from the number of bands, so the last row is always the strongest.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect. An effect set on the link itself wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-volume.json`

### Slider (`pricing-slider`)

A price calculator: a slider sets the amount, and a table shows how much falls into each price band and what it adds up to.

- Each band has its own price, and only the units inside that band pay it. Going up a band never makes the total smaller.
- The last band is open-ended, so it needs no upTo.
- The total is only shown. Work out the real price on the server.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect. An effect set on the link itself wins.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-slider.json`

### Breakdown (`pricing-breakdown`)

One price taken apart: a stack of layers, each as tall as its share, with what it pays for beside it. No JavaScript.

- The total is added up from the parts.
- Very small parts grow to fit their text, so their layer is taller than their share.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect. An effect set on the link itself wins.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/pricing-breakdown.json`
