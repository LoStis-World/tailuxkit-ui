# Portfolio sections

Your projects: rows, picture cards, a filter, a case study page, folders, an archive by year, an index table and a wall of tiles.

List, Index and Years are text first; Grid and Wall are picture first; Filter helps with many projects. Case study and Case file present a single project.

All variants with live previews: https://tailuxkit.com/blocks/portfolio

## Calm

### List (`portfolio-list`)

Projects as rows: category and year on the left, title and a sentence in the middle, an arrow that runs through on hover. The whole row is the link. No JavaScript.

- The whole row is the link through a stretched link, so keep other links out of the row.
- The arrow shows from the md breakpoint. With reduced motion it stays as it is.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-list.json`

### Grid (`portfolio-grid`)

Project cards in a grid of two large and three small, with tags under each picture. Pictures come from an image field or your own media snippet. No JavaScript.

- The grid repeats a pattern of two large and three small cards.
- Each project takes an image or your own media snippet.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-grid.json`

### Filter (`portfolio-filter`)

Project cards beside a list of categories with a count for each. Picking a category slides a surface to it and hides the other projects, and the ones that stay slide to their new places. The filter works without JavaScript.

- The filter is radio buttons and CSS, so it works without JavaScript. At most eight categories are used.
- motion sets how projects move when the filter changes: view-transition is the default, flip and none are the others.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-filter.json`

### Case study (`portfolio-case-study`)

The top of a project page: title, a short description and facts such as client and year, one wide picture, then pictures set off-grid that are uncovered from the bottom as you scroll. No JavaScript.

- The first picture loads with high priority because it is usually the largest element; the others are uncovered with Reveal as you scroll.
- Each place in the layout has its own aspect ratio and the picture is cropped to it.
- Every picture needs alt text; the facts beside the title are a description list.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-case-study.json`

### Years (`portfolio-years`)

An archive sorted by year, with title, client and discipline for each project. The year stays in view while its projects scroll, and a line draws in under the project you point at. No JavaScript.

- The year sticks from the md breakpoint and is pushed away by the next year, since each sticks only inside its own row.
- Each project row is one stretched link on its title.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-years.json`

### Wall (`portfolio-wall`)

Project tiles of different sizes in a tight grid, each with a label for title and client in the corner. The picture zooms a little on hover. No JavaScript.

- The tile sizes repeat in a pattern of six on wide screens; on phones every tile is full width.
- Without image each tile is a flat grey field and the label still shows.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-wall.json`

### Slider (`portfolio-slider`)

A quiet slider with one project in the middle and its neighbors smaller and paler at the sides. The text below fades in only for the project in the middle.

- Where CSS view timelines are missing, and with reduced motion, all pictures have the same size and every text is visible.

JavaScript: required. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-slider.json`

## Bold

### Awards (`portfolio-awards`)

A table of awards with client, award, project and year. On hover or focus a color fills the row from the left, the text changes as the color reaches it, and the outer columns move inwards. No JavaScript.

- It is a real table with a hidden caption, so screen readers can move by column. Below sm the client column is hidden and shown under the project name.
- With href the project name links, and the link covers the whole row.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-awards.json`

### Case file (`portfolio-casefile`)

One project as a file: title, description, facts and color swatches above a wide picture, and the deliverables below it. Choosing a deliverable melts the picture into the next one, in one of four effects.

- deliverables is now a list of objects with title, image and alt, at most eight. Before it was a list of strings.
- The deliverables are radio buttons, so arrow keys step through them.
- effect sets the change between pictures: melt, ink, strands or sand. With reduced motion they cross-fade.
- The swatches are decoration and hidden from screen readers.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-casefile.json`

### Peek (`portfolio-peek`)

Projects as large rows. A picture follows the pointer and rolls to the project you are on, while the other rows fade back. Each row is one link.

- On touch screens, on narrow screens and with reduced motion each row shows a small picture of its own.
- projects take an image. Without one the picture is a flat grey area.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-peek.json`

### Unfold (`portfolio-unfold`)

Projects as wide rows that open in place. The picture grows, the story unfolds below it, and scrolling on leads back to the next project. Native details elements, no JavaScript.

- Pass a content snippet to fill the opened part with your own layout.
- Several projects can be open at once. Opening one never closes another, so the page does not jump.
- Browsers without ::details-content open the row without the animation.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-unfold.json`

### Before and after (`portfolio-sketch`)

One project as it was and as it is now: two pictures with a handle to compare them, with facts and a link beside them.

- The handle is a range input, so it also works with the arrow keys and with touch.
- edge sets the line between the two pictures: a wave that swings while you drag, or straight.
- before takes a second picture from the same angle. Without it the left half shows image in black and white.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-sketch.json`

## Playful

### Folders (`portfolio-folders`)

Projects as folders with three screenshots sticking out of the top. On hover or keyboard focus the front tips open and the screenshots fan out. The whole folder is one link. No JavaScript.

- images takes up to three pictures per project; the last one sits in front. They are decoration and hidden from screen readers. For your own markup use the sheet snippet, which receives the project and the index 0, 1 or 2.
- The title link stretches over the whole folder, so keep other links out of it.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-folders.json`

### Badges (`portfolio-badges`)

Projects as name badges hanging from a strap, each with a picture and a small label. A badge swings a little when you point at it or reach it by keyboard. Each card is one link.

- Each strap takes the main color of its image. Set --strap on the block to use one color for all; without both it is your primary color.
- With reduced motion the badges hang still.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-badges.json`

### Dial (`portfolio-dial`)

Projects as numbers around a ring on a large picture. Choosing a number turns the ring to the marker, and the picture melts into the next one, the bright parts first. The text beside it follows.

- The ring holds up to eight projects. Further ones are not shown.
- Arrow keys step through the projects, and screen readers hear the project name instead of the number.
- The melt moves each picture by its own brightness with an SVG filter, so photos with light and dark areas work best. effect switches to ink, strands or sand. With reduced motion the pictures cross-fade.
- Set --dial on the block to change the color of the marker, and --dial-foreground for the number on it.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-dial.json`

## Technical

### Index (`portfolio-index`)

Every project as a row in a table with client, project, discipline and year, the count beside the heading. A soft surface follows the pointer from row to row. Each row is a link. No JavaScript.

- It stays a real table on phones; client and discipline columns hide below md and the client moves above the project name.
- The whole row is clickable through one stretched link on the project name.
- The surface uses CSS anchor positioning. Without anchor-scope the row you point at is tinted instead.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-index.json`
