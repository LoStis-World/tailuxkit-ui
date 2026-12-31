# Scroll sections

Sections that move with the scroll: pictures that zoom or open, rows that slide in, text that lights up or drifts, cards that stack, fan out or roll past.

Each of these moves or pins content while the page scrolls, so one or two per page are enough. Statements: Pinned text, Line reveal, Text showcase, Weight. Pictures: Zoom reveal, Window, Media showcase. Steps: Sequence, Glide steps, Stacked cards. Projects: Swap, Project stack. Check each note for what happens under reduced motion.

All variants with live previews: https://tailuxkit.com/blocks/scroll

## Calm

### Slide-in features (`scroll-slide-in`)

Rows of text and media whose two halves slide in from opposite sides and meet in the middle as each row scrolls into view. Every second row mirrors the layout.

- Each row slides in from both sides as it scrolls into view; every second row mirrors the layout.
- Without scroll support the rows show in place, so the text is always readable.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-slide-in.json`

### Sequence (`scroll-sequence`)

A pinned frame where each numbered step with its picture wipes over the last one from below while you scroll. A plain list under reduced motion.

- The frame is pinned and the section grows by about 70vh per step. With reduced motion the steps are a plain list.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-sequence.json`

## Bold

### Zoom reveal (`scroll-zoom`)

A heading above a pinned frame whose picture grows from small to full size as you scroll, with a caption that fades in at the end. Pass your own media or keep the placeholder.

- The section is 220vh tall so the frame can stay pinned while the picture grows. With reduced motion it is a normal frame without pinning.
- The caption fades in during the last quarter of the scroll.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-zoom.json`

### Pinned text (`scroll-pinned-text`)

A statement that stays on screen while its words light up one after another as you scroll. The dim words are real, readable text. Children appear below the statement.

- The dim words are real text, so the statement is readable before it lights up and for screen readers.
- Children appear below the statement and do not replace it, because the word-by-word fill is the point of the block.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-pinned-text.json`

### Curved reveal (`scroll-curve`)

A full-screen hero that stays in place while the next section rises over it on a curved edge that flattens out. By default that section shows a statement that lights up word by word; pass children to fill it with your own content instead. Pass your own media or keep the placeholder.

- The hero stays in place while the next section rises over it on a curve. Pass children to replace the built-in statement in that section.
- Pass your own media for the hero or keep the placeholder.
- Set glow for a soft light behind the curved edge. It uses your primary color; --curve-glow changes it.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-curve.json`

### Side panels (`scroll-panels`)

Full-screen colored panels that swing in from the right, tilted, and stack up while you scroll. The edges of the earlier panels stay visible on the left with their titles. A plain list under reduced motion.

- Each panel adds one screen of scrolling. Keep the text short, because a panel does not scroll by itself.
- The panels use your muted, primary, foreground and card colors in turn.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-panels.json`

### Swap (`scroll-swap`)

Projects as full-screen pictures, with a small frame that always shows the next one. As you scroll, one slanted line moves up the screen and swaps the big picture, its title and the frame together. On the last project the line takes the frame away.

- The section is one screen tall per project and stays pinned while you scroll through it.
- Each picture is used twice, full screen and cropped to a 4:5 frame, so keep the subject near the middle.
- With reduced motion the projects stand below each other and the frame is hidden.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-swap.json`

### Arc (`scroll-arc`)

Cards travel along a curve above one very large word while the section stays pinned. Each card stands upright at the top of the curve and tips away to the sides.

- The section gets taller with every card, so more cards mean more scrolling.
- Keep the title to one short word. It is set almost as wide as the screen.
- With reduced motion the cards stand in a normal grid below the title.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-arc.json`

### Horizontal scroll (`scroll-horizontal`)

A pinned section whose row of cards slides sideways while you scroll down, with the heading as the first item in the row. With reduced motion it is a row you can swipe. Pass your own items with images or keep the placeholders.

- The section grows with the number of cards, about 55vh of scrolling per card. With reduced motion it is a row you swipe instead.
- The cards have no links on purpose: focusing a card that has slid out of view would not bring it back. tilt turns the cards in 3D as they pass.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-horizontal.json`

### Media showcase (`scroll-media`)

A pinned picture that opens from a narrow strip to the full screen while you scroll, easing back from a slight zoom, with a title that fades in at the end. Pass children to replace the title with your own content, and your own media or keep the placeholder.

- The picture opens through clip-path, so the image itself does not resize. Pass children to replace the title that fades in at the end.
- Content in children is invisible until the end, but turns visible as soon as a link inside it gets keyboard focus.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-media.json`

### Window (`scroll-window`)

A heading and a full-width picture that starts as a rounded window in the middle and opens to the edges as it scrolls into view, while the picture eases back from a slight zoom. It is not pinned, so the page keeps its normal height.

- The window opens through clip-path, so the layout never moves. The picture is fully open once the frame has scrolled halfway into the viewport.
- With reduced motion the picture is shown fully open from the start.
- Pass media for your own picture or video and give it object-cover. Children replace the caption at the bottom.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-window.json`

### Carousel (`scroll-carousel`)

A pinned carousel for services: the names slide sideways through one picture and turn white inside it, while the picture and the text below change with them.

- Every item rests for a moment before the next one moves in, so there is time to read it.
- The longest name sets the size of all names, so long words make the whole row smaller.
- The links stay reachable by keyboard: focusing one scrolls to its item. With reduced motion the items stand in a plain grid.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-carousel.json`

### Text showcase (`scroll-text`)

Very large lines of text that drift sideways in opposite directions while the section scrolls past, every second line in the accent color. One real heading, readable without motion.

- There is one real heading; the lines are spans with spaces between, so screen readers read them as one sentence.
- distance sets how far the lines drift, 30 by default. The drift runs over the whole time the section crosses the screen.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-text.json`

### Line reveal (`scroll-lines`)

A large statement whose lines slide up from behind a mask one after another as the section scrolls into view. One heading, readable without motion.

- The statement is one heading, so it reads as one sentence. The lines only slide when the visitor allows motion.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-lines.json`

### Project stack (`scroll-projects`)

One full-screen panel per project: the picture grows as the panel arrives, the name runs along the bottom with the scroll, and the next panel slides over the last one while it darkens. Stacking is CSS position: sticky.

- Each project takes the full screen for a while: the panels are about 250dvh tall and overlap, so every project adds a lot of scrolling.
- counter shows the project number and marquee the running name along the bottom; both can be turned off.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-projects.json`

### Phone reel (`scroll-phone`)

A pinned phone between two large words whose screen moves through a series of pictures as you scroll, each one sliding up over the last. Built on CSS scroll-driven animations with a lazy fallback; with reduced motion the screen becomes a swipeable list.

- The words beside the phone are decoration; screen readers get a hidden heading instead.
- With reduced motion the phone does not stay in place and you swipe through the pictures inside the screen.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-phone.json`

### Credits (`scroll-credits`)

A pinned section with a portrait, a signature and a list of roles that rolls upwards like film credits as you scroll. Built on CSS scroll-driven animations with a lazy fallback; the roles are a description list, and with reduced motion nothing moves.

- The list only moves with the scroll and never on its own, so it needs no pause button. With reduced motion nothing moves.
- The roles are a description list. A role without its own name uses name.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-credits.json`

### Weight (`scroll-weight`)

Very large lines of text that start thin and get bolder as they scroll towards the middle of the screen. Made for variable fonts, one real heading. Built on View Progress.

- Use a variable font for the heading. from and to are font weights, 200 and 800 by default, and the font has to cover that range.
- Lines never wrap, because a line that gets bolder also gets wider. Keep each one short.
- With reduced motion every line shows its final weight.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-weight.json`

## Playful

### Strata (`scroll-strata`)

A full-screen hero that stays in place while the next section rises over it on soft, terraced layers of rock, and a second section rises over that one the same way. The layers fan out halfway up the screen and close again at the top. You pick one color, and the layers step darker or lighter from it.

- Set --strata to any color. Without it the layers use your primary color. Use shade to choose whether they get darker or lighter.
- The sections switch between your background and your foreground color. Add more entries to sections and each one gets its own transition.
- Every section but the last stays in place while the next one covers it, so keep the text short enough for one screen. With reduced motion everything scrolls normally and the layers stand still.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-strata.json`

### Stacked cards (`scroll-stack`)

Steps as large cards that pin and stack up while you scroll; the covered card steps back. Built on Sticky Stack, so the stacking itself needs no JavaScript.

- Built on Sticky Stack, so the stacking itself is position: sticky. top sets the offset for pages with a fixed header.
- shrink sets how far a covered card steps back; 0 keeps every card the same size.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-stack.json`

### Travel (`scroll-travel`)

One picture that travels with the reader: it swings from side to side between the stops of a story, tilts on the way and rests next to each text.

- The path is a cosine of the scroll position, so the picture slows down at every stop, however many you pass.
- On small screens the picture stays in the upper part of the screen and the texts scroll by below it.
- With reduced motion the picture stays on the right and all texts stand on the left. Pass media for a video or your own markup and give it size-full.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-travel.json`

### Parallax gallery (`scroll-parallax`)

A three-column picture gallery whose columns move at different speeds while the section scrolls past. Pass your images or keep the placeholders.

- All three columns stay visible on phones too, so no picture is hidden on small screens.
- With reduced motion the columns do not move.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-parallax.json`

### Card fan (`scroll-fan`)

A pinned stack of cards that fans out into an arc while you scroll, the middle card in the accent color. Below the lg breakpoint the cards slide down over each other instead. Fanned from the start under reduced motion.

- The middle card uses your primary color. With reduced motion the cards are fanned out from the start.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-fan.json`

### Tilt screen (`scroll-tilt`)

A heading above a large screen frame that starts tilted back and turns flat as you scroll, while the heading rises. Built on the Parallax scroll progress; pass your own screenshot or keep the sample board.

- The tilt reads --parallax-progress from the Parallax root and is flat once the section is a little under halfway through the viewport.
- With reduced motion the screen is flat from the start and the heading does not move.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-tilt.json`

## Technical

### Grains (`scroll-grains`)

A sticky chart made of grains next to a text in steps. With each step the same grains sort themselves into new groups.

- Let every step add up to the same total. Then each grain stays the same person or order.
- Screen readers get the numbers as a list with each step.
- A few hundred grains look best. For larger numbers raise grain and say in unit what one grain stands for.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-grains.json`

### Glide steps (`scroll-glide`)

The section pins while you scroll. A list of steps on the left marks the current one with a highlight that glides down and stretches on the way, and the next panel sweeps in from the bottom edge like a windscreen wiper. With reduced motion the panels are a plain list.

- The section is pinned and about 70vh taller per step. The highlight and the panel wipe come from one scroll value, so they stay in sync both ways.
- With reduced motion the panels are a plain list.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-glide.json`

### Counter (`scroll-counter`)

Figures that count up with the scroll position through CSS counters, with optional prefix and suffix, and a line above each one that fills along. Whole numbers only; screen readers read the final values.

- The numbers count with CSS counters and no JavaScript, so only whole numbers work. Use prefix and suffix for signs and units such as k, % or +.
- Screen readers read the final value of each figure, not the moving count.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/scroll-counter.json`
