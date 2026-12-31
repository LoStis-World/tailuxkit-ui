# Stats sections

Figures: counting rows and cards, a split-flap board, a bar chart, rings, one huge number and before-and-after rows.

A few figures sit in a Row or a Split grid, figures that need a sentence of context in Cards, and one headline figure in Hero. Shares read well as Dots or Rings, before and after as Delta or Shift.

All variants with live previews: https://tailuxkit.com/blocks/stats

## Calm

### Row (`stats-row`)

Figures along one route: a line runs from stop to stop as you scroll, and each figure counts up when the line passes it. Marked up as a description list; heading is optional. No JavaScript.

- Each figure counts up while the line crosses its part of the route. The list is a description list, so each value is read with its label.
- On wide screens the route runs across, on phones it runs down.
- The heading is optional; leave title empty for a plain row of figures.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-row.json`

### Cards (`stats-cards`)

Cards with one large figure each, a label and a sentence of context. A fine scale above shows where the figure stands and fills while the number counts up. Marked up as a description list. No JavaScript.

- Each figure counts up as you scroll, in step with its scale. With reduced motion both show their final state.
- Set max to choose where the scale ends. Percentages end at 100 on their own, and a figure without max has no scale.
- The cards are a description list, so each value is read together with its label.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-cards.json`

### Split (`stats-split`)

A heading that stays in view beside a column of very large figures. Each figure darkens as it scrolls into place. Marked up as a description list. No JavaScript.

- The label comes before the value in the markup, so screen readers read it first.
- The heading only stays in view on wide screens. Values never wrap, so keep them short.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-split.json`

## Bold

### Hero (`stats-hero`)

One figure as large as the page allows. It grows into place as you scroll, with a sentence below and smaller figures in a row underneath. All one description list. No JavaScript.

- The big figure scales with the width of the block and the number of characters, so short values such as 38M look best.
- The figure uses the primary text color; the small figures stay in the normal text color.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-hero.json`

## Technical

### Bento (`stats-bento`)

A bento of figures: one large figure on a dark tile with a dotted globe whose cities appear as you scroll, two smaller figures and a customer quote. No JavaScript.

- Every figure is a description list, so its value is read with its label. The globe and its city dots are decoration.
- The globe is a dot pattern under a round mask and takes the primary color.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-bento.json`

### Dots (`stats-dots`)

Percentages as a grid of 100 dots each, filling from the top as you scroll, with the figure below and a label. No JavaScript.

- value is a whole number from 0 to 100. The dot grid is hidden from screen readers; they read the figure with its label.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-dots.json`

### Shift (`stats-shift`)

A before and after chart made of grains with a slider. Only the grains that change their group move.

- Before and after should add up to the same total. Otherwise grains fade in or out.
- The slider is a native range input and works with the arrow keys. The two names below it jump to either end.
- A few hundred grains look best. For larger numbers raise grain and say in unit what one grain stands for.

JavaScript: required. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-shift.json`

### Board (`stats-board`)

Figures on a split-flap board: each character sits on its own tile and flips open as the board scrolls into view.

- Each character sits on its own tile that flips open as the board scrolls into view. The tiles are hidden from screen readers, which read each value as text.
- The board stays dark with amber digits in both themes on purpose, like a real departure board.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-board.json`

### Chart (`stats-chart`)

A headline figure beside a bar chart built from plain elements. The bars grow as you scroll, one of them is highlighted and every value is written out for screen readers. No chart library, no JavaScript.

- Bar heights are relative to the largest value. The short labels above the bars are hidden from screen readers, which hear the day, the full number and the unit instead.
- highlight is the index of the bar drawn in the primary color.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-chart.json`

### Rings (`stats-rings`)

Percentages as rings inside one another, drawn as you scroll, beside a list with the figures in the same order from the outside in. No JavaScript.

- The first item is the outer ring. Each percent is clamped between 0 and 100 before it is drawn.
- Four tones repeat, so three or four figures read best.
- The rings are hidden from screen readers; the figures are a description list.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-rings.json`

### Delta (`stats-delta`)

Before and after figures row by row: as you scroll, a line crosses out the old value and the new one rises beside it, with the change at the end. No JavaScript.

- The before and after values carry hidden labels, so screen readers do not rely on the strike-through to tell them apart.
- The change is plain text you pass in, so it can be a percentage, points or anything else.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-delta.json`
