# Gallery sections

Layouts for pictures: grids and columns, a before and after slider, prints, a viewer, a sideways strip, a photo essay and a lightbox.

Images covers most picture sets. Strip, Viewer and Lightbox are for browsing, Story for a photo essay and Labels for art with titles and years.

All variants with live previews: https://tailuxkit.com/blocks/gallery

## Calm

### Images (`gallery-images`)

A picture gallery with two layouts: a grid with one large picture, or masonry columns in which every picture keeps its own height. Captions are optional. It lays out your images; click behavior is up to you.

- layout grid makes the first picture 2×2 and lets the next four fill the rest, so five pictures fit exactly. layout columns keeps each picture's own height.
- The block only lays out your images. Opening a picture on click is up to you.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-images.json`

### Before and after (`gallery-compare`)

A heading above a large before and after comparison with a draggable handle. Built on Compare Slider.

- Built on Compare Slider, so the handle needs JavaScript. The images go in through beforeImage and afterImage, or your own beforeMedia and afterMedia snippets.
- orientation sets whether the handle moves sideways or up and down. label names the slider for screen readers.
- edge="wave" curves the line around the handle and lets it swing while dragging. Browsers without the CSS shape() function show the straight edge.

JavaScript: required. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-compare.json`

### Viewer (`gallery-viewer`)

One large picture with its caption and position, and a row of thumbnails below to switch. The pictures blur into each other. Radio buttons and CSS, no JavaScript.

- The thumbnails are radio buttons with the caption as hidden text, so arrow keys step through the pictures and screen readers hear which one is chosen.
- All thumbnails share one row, so six to eight pictures work best. Without images the block shows six flat gray placeholders.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-viewer.json`

### Strip (`gallery-strip`)

Pictures of equal height in one sideways row that runs to the edge of the screen, portrait and landscape mixed, each with a caption. Grab it with the mouse, swipe it or use the arrow buttons; it comes to rest on a picture.

- The row can take keyboard focus and is named after the heading, so arrow keys scroll it.
- The first picture lines up with the page content, the rest run to the right edge of the screen.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-strip.json`

### Story (`gallery-story`)

A photo essay: chapters with a picture, a heading and a paragraph, alternating between a wide picture and pictures beside the text. No JavaScript.

- The layout repeats every three entries: wide, picture left, picture right.
- Each chapter is an article with its own h3, and captions sit under the pictures as figcaptions.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-story.json`

### Lightbox (`gallery-lightbox`)

A grid of square thumbnails; each picture grows out of its thumbnail to full size over a dark backdrop, with the caption and a close button, and shrinks back when it closes. Built on the HTML popover attribute.

- Each thumbnail is a button with popovertarget. Escape or a click outside closes the picture, and Tab moves from the thumbnail into the open picture.
- Pass full for a larger file in the open view; the thumbnail keeps src.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-lightbox.json`

### Labels (`gallery-labels`)

Works hung in a row, each with a label like the ones on a gallery wall: artist, title, year and medium. Pictures keep their shape: portrait, landscape or square. No JavaScript.

- Each work is a figure and the label is its figcaption, with the title in a cite element. The list is ordered.
- ratio picks portrait (4:5), landscape (3:2) or square. Without src the picture is a flat gray placeholder.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-labels.json`

## Bold

### Cursor (`gallery-cursor`)

One large picture at a time. Over the left half the pointer becomes a round arrow back, over the right half an arrow forward. A click switches.

- Each half is a real button with its own name, so Tab, Enter and screen readers work.
- On touch screens, on narrow screens and with reduced motion two small arrow buttons show in the corners instead.
- slides take image and alt. Without an image the picture is a flat gray area.

JavaScript: required. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-cursor.json`

### Stage (`gallery-stage`)

One picture fills the screen, with its title and link at the bottom left and small thumbnails at the bottom right. Switching fades through a short blur. Radio buttons and CSS, no JavaScript.

- The title prop is only read by screen readers. What people see are the titles of the pictures.
- The thumbnails share one row, so up to eight pictures fit on a phone.
- Use gallery-viewer when the picture should sit inside the page with captions below.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-stage.json`

## Playful

### Polaroids (`gallery-polaroid`)

Square pictures as slightly tilted prints with captions, scattered in a wrapping row. No JavaScript.

- The prints are tilted by rotation only; on phones the offset is turned off so they line up.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-polaroid.json`

### Reveal (`gallery-reveal`)

Six pictures in an uneven grid with a caption and a detail line under each. Every picture opens with a different clip reveal as it scrolls into view: wipes from each side, a circle from the middle and one from the corner.

- Every picture opens with a different clip reveal as it scrolls into view, through the Reveal utilities. The layout is made for six pictures.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-reveal.json`

### Stack (`gallery-stack`)

Collections as small piles of prints, each with a title and a count. Pointing at a pile or tabbing to its link fans the top three pictures out. No JavaScript.

- images takes up to three picture URLs per collection, top one first. They are decoration (empty alt) because the title already names the collection; without them the prints are flat gray.
- The title links and its link covers the pile. With reduced motion the pile fans out without a transition.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-stack.json`

### Arc (`gallery-arc`)

A carousel whose pictures stand on a curve, the outer ones turned in and closer. The curve follows the scroll position, so dragging, swiping, arrows and dots all move it.

- The curve is drawn with CSS scroll-driven animations. Without them, or with reduced motion, it is a flat carousel with the same controls.
- It loops, so use at least five slides or the same picture shows twice on wide screens.
- slides take image, alt and href. Without an image the picture is a flat gray area.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-arc.json`

### Row (`gallery-row`)

A row of tall, narrow pictures. The chosen one opens wide and shows its caption while the others close to strips. On phones the strips lie below each other. Radio buttons and CSS, no JavaScript.

- Five to eight pictures work best. With more, the strips get too narrow for their captions.
- Arrow keys step through the pictures.
- The change animates flex-grow, so the browser lays out the row on every frame of it.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-row.json`

### Rings (`gallery-rings`)

Two rings of small pictures around a heading. They turn in opposite directions while you scroll and stand still when you stop.

- The outer ring has 16 places and the inner one 10. Fewer pictures repeat, and the repeats are hidden from screen readers.
- With reduced motion the rings stand still.
- On narrow screens the outer ring runs off both sides.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-rings.json`

### Fog (`gallery-fog`)

A picture behind a fogged window. Wiping with the mouse or a finger clears the glass, a few drops run down, and after a while it fogs up again. A button clears it all at once.

- One wiped streak is there from the start, so people see what to do.
- On touch screens a sideways finger wipes and an up or down one still scrolls the page.
- With reduced motion no drops run down.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-fog.json`

### Loom (`gallery-loom`)

A picture woven from threads beside a list of names. Picking a name weaves its picture over the old one.

- The pictures are cropped to a square.
- Pictures from another domain work too, because the canvas is never read back.
- With reduced motion the pictures change without weaving.

JavaScript: required. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/gallery-loom.json`
