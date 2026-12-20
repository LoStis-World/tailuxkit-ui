# Portfolio sections

Your projects: rows, picture cards, a filter, a case study page, folders, an archive by year, an index table and a wall of tiles.

List, Index and Years are text first; Grid and Wall are picture first; Filter helps with many projects. Case study and Case file present a single project.

All variants with live previews: https://tailuxkit.com/blocks/portfolio

## Calm

### List (`portfolio-list`)

Projects as rows: category and year on the left, title and a sentence in the middle, an arrow that moves on hover. The whole row is the link.

- The whole row is the link through a stretched link, so keep other links out of the row.
- The round arrow shows from the md breakpoint and slides on hover; with reduced motion it moves without the slide.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-list.json`

### Grid (`portfolio-grid`)

Project cards in a grid of two large and three small, with tags under each picture. Pictures come from an image field or your own media snippet.

- The grid repeats a pattern of two large and three small cards.
- Each project takes an image or your own media snippet.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-grid.json`

### Filter (`portfolio-filter`)

Project cards beside a list of categories with a count for each. Picking a category hides the other projects, and projects that come back fade in. The filter works without JavaScript; with motion set, the projects slide to their new places.

- The filter is radio buttons and CSS, so it works without JavaScript. At most eight categories are used.
- motion sets how projects move when the filter changes: none, view-transition or flip.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-filter.json`

### Case study (`portfolio-case-study`)

A project page: a large title, a short description and facts such as client and year, one wide picture, then pictures set off-grid that rise into place one after another as you scroll.

- The first picture loads with high priority because it is usually the largest element; the others rise in with Reveal as you scroll.
- Every picture needs alt text; the facts beside the title are a description list.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-case-study.json`

### Years (`portfolio-years`)

An archive sorted by year: a large year beside each group of projects, with client, title and discipline. The year stays in view while its projects scroll. No JavaScript.

- The year sticks from the md breakpoint and is pushed away by the next year, since each sticks only inside its own row.
- Each project row is one stretched link on its title.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-years.json`

### Wall (`portfolio-wall`)

Project tiles of different sizes in a tight grid, each with a small frosted label for client and title in the corner. The picture zooms a little on hover. No JavaScript.

- The tile sizes repeat in a pattern of six on wide screens; on phones every tile is full width.
- Without image each tile is a flat grey field and the label still shows.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-wall.json`

### Slider (`portfolio-slider`)

A quiet slider with one project in the middle and its neighbors smaller and paler at the sides. The text below fades in only for the project in the middle.

- Where CSS view timelines are missing, and with reduced motion, all pictures have the same size and every text is visible.

JavaScript: required. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-slider.json`

## Bold

### Awards (`portfolio-awards`)

A table of awards with client, award, project and year. On hover or focus a color fills the row from the left and the outer columns move inwards. No JavaScript.

- It is a real table with a hidden caption, so screen readers can move by column. Below sm the client column is hidden and shown under the project name.
- With href the project name links, and the link covers the whole row.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-awards.json`

### Case file (`portfolio-casefile`)

One project as a file: a case number with color swatches, a large title, description, deliverables and industry in three columns, a link and a wide picture. No JavaScript.

- The three columns are a description list. The swatches are decoration and hidden from screen readers.
- Pass media for the picture and give it object-cover; without it the block shows a flat grey placeholder.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-casefile.json`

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

### Sketch (`portfolio-sketch`)

One project whose picture is drawn with a single line as you scroll and turns into the photo at the end, with facts and a link beside it.

- The section is 2.6 screens tall, so there is room to draw. With reduced motion it has its normal height and shows the photo.
- Pictures with clear light and dark areas work best.
- The picture has to come from your own domain or allow cross-origin reading. Otherwise the photo shows without the drawing.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-sketch.json`

## Playful

### Folders (`portfolio-folders`)

Projects as folders: a card with a tab, three screenshots sticking out of the top. On hover or keyboard focus the screenshots fan out and lift. The whole card is one link.

- sheet(project, i) renders the three screenshots per folder; i is 0, 1 or 2 and the last one sits in front.
- The title link stretches over the whole card, so keep other links out of it.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-folders.json`

### Badges (`portfolio-badges`)

Projects as name badges hanging from a strap, each with a picture and a small label. A badge swings a little when you point at it or reach it by keyboard. Each card is one link.

- Each strap takes the main color of its image. Set --strap on the block to use one color for all; without both it is your primary color.
- With reduced motion the badges hang still.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-badges.json`

### Dial (`portfolio-dial`)

Projects as numbers around a ring, with a round picture in the middle. Choosing a number turns the ring to the marker and changes the picture and the text. Radio buttons and CSS, no JavaScript.

- The ring holds up to eight projects. Further ones are not shown.
- Arrow keys step through the projects, and screen readers hear the project name instead of the number.
- Set --dial on the block to change the color of the marker.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-dial.json`

## Technical

### Index (`portfolio-index`)

Every project as a row in a table with client, project, discipline and year, the count beside the heading. Each row is a link. No JavaScript.

- It stays a real table on phones; client and discipline columns hide below md and the client moves above the project name.
- The whole row is clickable through one stretched link on the project name.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/portfolio-index.json`
