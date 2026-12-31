# Comparison sections

Ways to compare: a feature table, without-and-with cards, bars, head to head, a switch, a price stack, lanes, option cards and a pair of scales.

Table compares many features across plans. Without and with sets the problem against your product, Versus puts two options face to face, and Stack adds up the tools your product replaces. Bars, Score, Lanes and Matrix compare numbers. Figures sets one huge number against another, and Scale weighs short points.

All variants with live previews: https://tailuxkit.com/blocks/comparison

## Calm

### Without and with (`comparison-split`)

Two joined halves that set the problems without your product against the same points with it, line by line, the second half highlighted. The check marks draw themselves as you scroll. No JavaScript.

- The prop for the highlighted half is called with; the other half is without.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-split.json`

### Versus (`comparison-versus`)

Two options face to face with a "vs" mark between them. Each row has its topic in a small pill in the middle and the two answers left and right. No JavaScript.

- The rows are a description list: the topic is the dt, each answer a dd that starts with the option name for screen readers.
- The column headings above the list are decoration and hidden from screen readers, because every answer already names its option.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-versus.json`

### Cards (`comparison-cards`)

Three options on joined surfaces, each with what it is good at and where it falls short. The highlighted one is dark and carries a badge. No JavaScript.

- Strengths and weaknesses are two lists under their own small headings, so the meaning does not depend on the check and cross icons.
- The highlighted surface uses the foreground color as its background and turns light in dark mode.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-cards.json`

## Bold

### Figures (`comparison-figures`)

Two huge figures side by side on blocks of color that fill the page, each with a label and a sentence. No JavaScript.

- Use the same unit on both sides, so the figures can be compared.
- The section runs to the edges of the page, so place it outside a container with a maximum width.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-figures.json`

## Playful

### Scale (`comparison-scale`)

Two options on a pair of scales. The points of each one lie in its pan, and the side with more of them sinks. No JavaScript.

- The side with more points sinks. Set tilt from -9 to 9 to decide it yourself; a negative number lowers the left pan.
- Keep the points to a few words, and to six or fewer per side.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-scale.json`

## Technical

### Table (`comparison-table`)

A feature comparison table with grouped rows, a highlighted plan and hidden text for every check and dash. Scrolls sideways on phones with the feature column fixed. No JavaScript.

- It is a real table with header scopes, and every check and dash has hidden text, Included or Not included by default.
- On phones the table scrolls sideways inside a focusable region, with the feature column fixed.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-table.json`

### Bars (`comparison-bars`)

A figure compared across options as horizontal bars that grow as you scroll, one highlighted, with every value written out as text. No JavaScript.

- Every value is written out as text beside its bar, and the bars are hidden from screen readers.
- metric names the figure being compared; note explains the source or reading direction.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-bars.json`

### Score (`comparison-score`)

A table of scores out of five per criterion and option, drawn as short bars, with one option highlighted. No JavaScript.

- It is a table with a hidden caption; each cell also has the score as hidden text such as "4 out of 5". On narrow screens the table scrolls sideways.
- highlight is the index of the option to color. max sets the number of bars.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-score.json`

### Matrix (`comparison-matrix`)

A two-by-two chart that places each option on two axes, with the best corner tinted, next to a list that says the same in words. No JavaScript.

- The chart is decoration and hidden from screen readers; the list beside it carries the same information.
- x and y are percentages from the bottom left. Keep labels short so they fit near the edges.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-matrix.json`

### Switch (`comparison-switch`)

A segmented switch between two or more ways of working. Each one shows a short summary, a list of tasks with the time they take and a total. Radio buttons and CSS, no JavaScript.

- The switch is a set of radio buttons, so arrow keys move between options. selected picks the one shown first.
- The gray track behind the options is a pseudo-element on the fieldset that spans exactly the option columns.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-switch.json`

### Stack (`comparison-stack`)

The tools your product replaces, each with its monthly price. As you scroll they are struck through one after another, then comes your single price in a dark card with a button. No JavaScript.

- The total is added up from the tool prices; currency and period are props, the numbers are formatted with Intl.NumberFormat.
- The crossed-out total is an s element, so it reads as no longer relevant rather than as a second price.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-stack.json`

### Lanes (`comparison-lanes`)

Each option as a lane of segments sized by the hours they take, so the length of the lane shows the total. The lanes grow as you scroll, and one can be highlighted. No JavaScript.

- Each lane is as long as its share of the longest one, and each segment as wide as its share of the lane.
- Names and hours are listed under each lane, so they stay readable however short a segment is. The bar itself is hidden from screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/comparison-lanes.json`
