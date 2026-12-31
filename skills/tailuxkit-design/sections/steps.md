# Steps sections

A process in numbered steps: a row, a list beside a heading, tabs, cards, stairs, a checklist, a flow, a terminal and bars on a calendar.

Row fits three or four short steps, Split and Cards steps with more text, Tabs and Accordion steps with a picture each. Progress is a setup checklist and Flow ends in a result. Slabs are loud, Terminal suits developer tools, and Weeks shows how long steps take and where they overlap.

All variants with live previews: https://tailuxkit.com/blocks/steps

## Calm

### Row (`steps-row`)

Numbered steps in a row joined by a line that draws itself as you scroll, stacking with a vertical line on phones. An ordered list, no JavaScript.

- The steps are an ordered list, so screen readers count them. On phones the row turns into a column with a vertical line.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-row.json`

### Split (`steps-split`)

A heading and link that stay in place on wide screens beside a vertical list of numbered steps, each with an optional duration. The line between the steps draws itself as you scroll. No JavaScript.

- The heading and link stay in place on wide screens while the steps scroll past. Each step can carry a duration.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-split.json`

### Tabs (`steps-tabs`)

A two-tone heading above a row of numbered pill tabs. The chosen step shows its title, description, a button and a wide picture below. The tabs are a native radio group, so arrow keys and switching work without JavaScript.

- The tabs are radio buttons, so arrow keys move between steps. The chosen step is not kept in the URL.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-tabs.json`

### Cards (`steps-cards`)

Steps as joined panels, each with a huge number cut off at the lower edge that fills with your primary color as you scroll. An ordered list, no JavaScript.

- The large numbers are decoration and hidden from screen readers; the ordered list gives the count.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-cards.json`

### Accordion (`steps-accordion`)

Numbered steps as an accordion: one open at a time with its description and a picture, the big number turning to the accent color when open. No JavaScript.

- The steps are details elements sharing a name inside an ordered list; the first one starts open.
- Without image each open step shows a flat gray picture field.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-accordion.json`

## Bold

### Slabs (`steps-slabs`)

Steps as full-width bands of color with huge numbers that are cut off at the lower edge. The number changes sides from step to step. No JavaScript.

- The numbers are decoration. The steps are an ordered list, so screen readers count them.
- The section runs to the edges of the page, so place it outside a container with a maximum width.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-slabs.json`

## Playful

### Stairs (`steps-stairs`)

Numbered steps as picture cards that climb like a staircase on wide screens. The step number sits in a round notch cut into each picture with a CSS mask; without a picture the card shows a flat gray field. An ordered list, so screen readers count the steps.

- The staircase starts at the lg breakpoint and works for any number of steps. On tablets the left column is offset instead.
- Without a picture a card shows a flat gray field.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-stairs.json`

### Deck (`steps-deck`)

One step at a time on a card that sits on a small deck, with up and down arrows and a counter such as 01 / 04. Built on radio buttons and CSS, so it works without JavaScript.

- Each step has a hidden radio button. Keyboard users tab to the group and switch with the arrow keys; the arrows on the card are for the mouse.
- Only the current card is visible to screen readers. Each radio is named with its number and title, so the full list is announced.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-deck.json`

### Receipt (`steps-receipt`)

The steps of an order on a receipt that prints out of a slot as you scroll: a time, a title and a line for each step, dashed rules, a total and a torn edge at the bottom. No JavaScript.

- The steps are an ordered list. The torn edge is a CSS mask, so a box-shadow on the receipt is cut along it.
- Pass total as null to leave out the last line.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-receipt.json`

## Technical

### Progress (`steps-progress`)

A setup checklist with a progress bar: finished steps are ticked, the current one is highlighted with its button, the rest wait with their own. No JavaScript.

- Mark steps as done with done; the first step that is not done becomes the current one and gets aria-current="step".
- Done steps add the done label as hidden text, so screen readers do not rely on the tick.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-progress.json`

### Flow (`steps-flow`)

Steps as arrow-shaped panels that slide into each other, ending in a result in your primary color. Side by side on wide screens, pointing down on phones. No JavaScript.

- The result panel is the last item of the same ordered list and can be left out with result={null}.
- The panels point right from the md breakpoint and down below it. The shape is a clip-path, so a box-shadow on a panel is cut off.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-flow.json`

### Terminal (`steps-terminal`)

Numbered steps beside a terminal that types the command for each one and shows its output.

- The terminal lines come from the steps, so both sides stay in the same order.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-terminal.json`

### Weeks (`steps-weeks`)

Steps as bars on a row of weeks, so you see how long each one takes and where they overlap. The bars grow as you scroll. No JavaScript.

- from and to count from 1. The row is as long as the last step needs.
- when is the time written next to the title. The bars are decoration. Set unit to Day or Month for other time spans.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/steps-weeks.json`
