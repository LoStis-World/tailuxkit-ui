# Stats sections

Figures: counting rows and cards, a split-flap board, a bar chart, rings, one huge number and before-and-after rows.

A few figures sit in a Row or a Split grid, figures that need a sentence of context in Cards, and one headline figure in Hero. Shares read well as Dots or Rings, before and after as Delta or Shift.

All variants with live previews: https://tailuxkit.com/blocks/stats

## Calm

### Row (`stats-row`)

Figures in one row with dividers, each counting up with the Number Ticker as it scrolls into view. Marked up as a description list; heading is optional.

- Each figure counts up with the Number Ticker when it scrolls into view. The list is a description list, so each value is read with its label.
- The heading is optional; leave title empty for a plain row of figures.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-row.json`

### Cards (`stats-cards`)

A heading above cards with a counting figure, a label and a sentence of context. Marked up as a description list.

- Each figure counts up with the Number Ticker when it scrolls into view.
- The cards are a description list, so each value is read together with its label.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-cards.json`

### Split (`stats-split`)

A heading beside four large figures in a two-by-two grid with fine dividers, marked up as a description list. No JavaScript.

- Four figures sit in a two-by-two grid. The label comes before the value in the markup, so screen readers read it first.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-split.json`

## Bold

### Hero (`stats-hero`)

One figure in huge type with a sentence beside it, and three smaller figures in a row underneath. All one description list. No JavaScript.

- The big figure scales with the viewport through clamp(), from 5rem on phones up to 13rem.
- The figure uses the primary text color; the three small figures stay in the normal text color.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-hero.json`

## Technical

### Bento (`stats-bento`)

A bento of figures: one large figure on a dark tile with a dotted globe, two smaller figures and a customer quote. No JavaScript.

- Every figure is a description list, so its value is read with its label. The globe and its city dots are decoration.
- The globe is a dot pattern under a round mask and takes the primary color.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-bento.json`

### Dots (`stats-dots`)

Percentages as a grid of 100 dots each, with the filled dots showing the share, the figure below and a label. No JavaScript.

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

A headline figure beside a small bar chart built from plain elements, with one bar highlighted and every value written out for screen readers. No chart library, no JavaScript.

- Bar heights are relative to the largest value. The short labels above the bars are hidden from screen readers, which hear the day, the full number and the unit instead.
- highlight is the index of the bar drawn in the primary color.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-chart.json`

### Rings (`stats-rings`)

Percentages as rings drawn with a conic gradient, the number in the middle and a label below. Two across on phones, four on wide screens. No JavaScript.

- Each ring is a conic-gradient background; the percent is clamped between 0 and 100 before it is drawn.
- Marked up as a description list with the label as dt and the percentage as dd.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-rings.json`

### Delta (`stats-delta`)

Before and after figures row by row: the old value struck through, an arrow, the new value and the change in a colored pill. No JavaScript.

- The before and after values carry hidden labels, so screen readers do not rely on the strike-through to tell them apart.
- The change is plain text you pass in, so it can be a percentage, points or anything else.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/stats-delta.json`
