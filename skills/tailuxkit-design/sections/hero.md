# Hero sections

The first section of a landing page: centered or split, with a screenshot, a sign-up field, huge type, a phone, a ticket, pictures that move or a panel with a carousel.

The hero holds the page heading, so it carries the one idea of the page. For a calm product page use Centered or Split; to show the product itself use Mockup, Monitor or Signup. Studios and portfolios lean on type (Statement, Wordmark, Poster, Corner, Bold) or on pictures (Shrink, Mask, Zoom, Strips, Trio).

All variants with live previews: https://tailuxkit.com/blocks/hero

## Calm

### Centered (`hero-centered`)

A centered hero: eyebrow, large heading, description and two shadcn Buttons above a wall of notes that lie scattered at first and slide into a neat grid on scroll. Texts, links and notes are props; actions and media are snippets.

- notes holds the tiles. Twelve fill three rows on wide screens; pass an empty list to end the hero after the buttons.
- The media snippet replaces the notes, for example with a screenshot. intro adds an entrance to it: circle, expand, wipe, wipe-up, tilt or drop.
- The notes are decoration and hidden from screen readers. With reduced motion, or in a browser without scroll-driven animations, they lie in the grid from the start.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-centered.json`

### Split (`hero-split`)

A two-column hero: copy on one side, a week calendar that fills with bookings on the other, stacked on small screens. Your own media can replace the calendar. reverse swaps the sides, and an optional card sits tilted over the corner. Texts and links are props; actions and media are snippets.

- reverse swaps the text and media sides on wide screens. On phones they always stack with the text first.
- shape cuts the media into an arch or a blob. card adds a tilted card over the lower corner that straightens on hover and focus.
- The bookings drop in once on load with CSS only. They are decoration and hidden from screen readers; the media snippet replaces them.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.
- The columns read --tracks: class="lg:[--tracks:2fr_1fr]" makes the text twice as wide as the media. The page builder sets it for you.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-split.json`

### Signup (`hero-signup`)

A centered headline with a large sign-up field right in the hero, a native form, and a report below it whose bars grow on scroll. A media snippet can replace the report.

- The field sits in a native form. Set action, method and name to match your sign-up endpoint; the field is required.
- The label is visually hidden but read by screen readers, so keep it meaningful.
- error shows a message under the field and marks it invalid; processing disables the button. With onsubmit you can send the form yourself, for example with Inertia router.post.
- pages holds the rows of the report. The longest bar belongs to the highest value. The report is decoration and hidden from screen readers.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-signup.json`

### Search bar (`hero-search`)

A full picture with a headline whose last words sit on a highlight in your primary color, a small card with a figure and a progress bar in the top right, and a native search form across the bottom with one labelled field per entry. The picture comes from the media snippet.

- The bar is a native form with role="search". Set action and method, and give every field a name.
- The highlight behind the last words of the heading uses your primary color with its own text color, so it stays readable on any picture.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-search.json`

### Gradient (`hero-gradient`)

A rounded panel filled with a soft gradient mixed from your primary color, the headline top left and the description and button at the bottom.

- The gradient is mixed from your primary color and two shifted hues of it, so it follows any theme.
- The color layer is blurred and sits behind the text, so the copy stays sharp.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-gradient.json`

## Bold

### Panel (`hero-panel`)

Two panels side by side: a dark one with the headline, a muted second line, buttons and a row of small figure cards, and a picture carousel with a tag, a caption, a link at the top and arrow buttons. Pictures come from the media snippet.

- The picture side is the Carousel component. The media snippet gets each slide and its index, so render one image per slide.
- The left panel swaps the foreground and background colors, so it turns light in dark mode.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-panel.json`

### Phone (`hero-phone`)

A headline in two very large uppercase parts, one on each side of a phone in the middle, with a curved line running behind them. The description and buttons sit in a row below. Put your app screen in the screen snippet.

- Keep both halves of the heading short. On wide screens the phone sits between them and covers long words.
- The built-in phone screen is decoration and hidden from screen readers. Pass your own screen snippet with real alt text.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-phone.json`

### Wiper (`hero-wiper`)

A full-width hero of slides with their own background and headline. A button or the pointer wipes the next slide in along an edge that swings from the top like a windscreen wiper. Use HeroWiper.Item children for your own slides, or the slides prop. Built on Wiper Panels.

- Put HeroWiper.Item children inside for your own slides, each with its own background. Without children the slides prop is used.
- With hover on, the pointer wipes in the next slide. The button stays for keyboard users and appears when it has focus.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-wiper.json`

### Statement (`hero-statement`)

A headline in huge capitals across the page, then a short description, a few key figures and a round arrow link. An optional picture opens to the full width on scroll. For studios and portfolios.

- The headline is set in uppercase with a size that scales with the window. Keep it short, about four to six words.
- meta holds the figures under the description.
- The media snippet is cropped to a wide shape, 4:3 on phones and 21:9 from the sm breakpoint.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-statement.json`

### Wordmark (`hero-wordmark`)

The name set across the full width, an optional picture that overlaps its lower part, a description and two buttons in a row below, and a ticker of services with a pause button.

- The name fills the full width without JavaScript; its size comes from the container width and the number of letters.
- The ticker of services has a pause button that works with CSS alone. With reduced motion it does not move.
- In browsers with text-fit (Chrome 150+) the name fills the width exactly; elsewhere a width estimate per character sizes it.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-wordmark.json`

### Corner (`hero-corner`)

A full-height picture with a very large headline in the bottom left corner and a small card in the bottom right. An optional bar of figures runs along the bottom edge in your primary color. The picture comes from your media snippet.

- The picture comes from your media snippet and fills the full height. Choose one with a calm lower left corner for the headline.
- Pass stats to add the bar of figures along the bottom edge. Without them the bar is not rendered.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-corner.json`

### Cut-out (`hero-cutout`)

A colored card with a cut-out in the top right corner for the navigation and one in the bottom right for the button. The cut-outs fit their content, and the curves around them work on any page background.

- The cut-outs are not a mask: the card is built from parts in the card color, so the curves work on any page background.
- The cut-outs grow with the navigation and the button inside them. On phones the top one holds a menu button and grows over the card when the menu opens.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-cutout.json`

### Shrink (`hero-shrink`)

A full-width picture with the headline and buttons on top. As you scroll past, the picture pulls in from the edges and becomes a card with rounded corners. Pass an image, your own media, or keep the placeholder.

- The picture turns into a rounded card through clip-path, so the layout does not shift while you scroll.
- Without scroll support and with reduced motion the picture stays full width. The image loads with high priority because it is usually the largest element.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-shrink.json`

### Mask (`hero-mask`)

A large picture seen through four staggered panels, with the headline in the free space beside them. On wide screens the picture stays in place while you scroll and the panels open up to the whole of it.

- Without scroll-driven animations or with reduced motion the panels stay as they are and the section is one screen tall.
- On wide screens the headline has the left half above the panels, so keep the text short.
- The picture stays in place with position: sticky, which stops working inside a parent with overflow: hidden.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-mask.json`

### Zoom (`hero-zoom`)

A full-width hero that opens with a wall of pictures. The wall rises on load, then the view moves into the middle picture until it fills the hero. The headline sits in front from the first frame.

- The wall has eight places around the middle picture. Pass fewer pictures and they repeat.
- The pictures around the middle leave the view after the zoom, but the browser still loads them. Use small files.
- With reduced motion, or in a browser without @starting-style, the hero starts with the middle picture.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-zoom.json`

### Bold (`hero-bold`)

A headline in heavy uppercase lines where every second line is only outlined, a picture on the right and a row of numbers under a thick rule.

- Every second line is drawn as an outline only. The lines are separate spans with spaces between, so screen readers read them as words.
- The numbers below the rule are not uppercased, so units such as m keep their case.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-bold.json`

### Poster (`hero-poster`)

One huge word across the top like a poster, with a picture card standing in front of it. The headline and button sit bottom left, the description bottom right. The word is decoration and hidden from screen readers.

- The large word is decoration and hidden from screen readers. Its size fits about seven letters; for longer words override the class.
- The picture card stands in front of the word and overlaps it.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect.
- The columns read --tracks: class="lg:[--tracks:2fr_24rem_1fr]" gives the title twice the room of the description. If you also give the picture a larger width, pass imageSizes so the browser loads a larger file.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-poster.json`

### Invert (`hero-invert`)

A very large headline with a round cursor that grows over it and inverts the letters underneath. Description and two buttons below.

- The circle uses mix-blend-difference, so it works on light and dark pages without extra colors.
- Below 1024 px, on touch screens and with reduced motion there is only the normal pointer.
- size sets the width of the circle over the headline in px.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-invert.json`

### Gather (`hero-gather`)

A full-screen picture with the headline on top. As you scroll, it shrinks to the middle while more pictures slide in from all sides and close up around it into a wall. Pass your own pictures or keep the grey tiles.

- The wall has nine places around the picture in the middle, eight on phones. Pass fewer pictures and they repeat.
- The hero stays in place while the wall closes, so the section is taller than the screen: 270vh, on phones 230vh. With reduced motion the pictures follow below as a grid.
- A click opens a picture large, through the HTML popover attribute. Set full on a picture to load a bigger file there.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-gather.json`

### Edge (`hero-edge`)

Full-screen pictures with one large headline each. On a switch an edge runs across the screen: it erases the old headline and writes the next one as an outline, and the next picture follows behind it and fills in the letters.

- The slides do not change by themselves. People use the names at the bottom, the arrows or a swipe.
- media renders the picture of a slide and gets the slide and its index. A dark gradient over it keeps the text readable.
- A click during a switch is kept and runs right after it.
- With reduced motion the slides change without the edge.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-edge.json`

## Playful

### Particles (`hero-particles`)

The title drawn large as small dots that swirl away from the pointer and settle back into the letters, with a short text and two buttons centered below.

- The title stays real text under the canvas, so search engines, screen readers and copying work as usual.
- One or two short words work best. The size follows the longest word.
- One gust passes through the word when it first comes into view. After that the dots only move with the pointer. With reduced motion the title is plain text.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-particles.json`

### Morph (`hero-morph`)

A hero that stays on screen while you scroll. Above the title a cloud of dots forms one word or number after the next, for example three distances or three steps.

- The section is about 80svh of scroll per word tall, so each word gets room. With reduced motion it is as tall as its content and shows the first word.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: required. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-morph.json`

### Gallery (`hero-gallery`)

A centered headline above large portrait cards at two heights that scroll past on the Marquee, with a pause switch that needs no JavaScript.

- The strip runs on the Marquee and pauses on hover. The pause switch is a checkbox that works without JavaScript.
- With reduced motion the strip stands still and you can scroll it sideways.
- Every second card sits lower. Use an even number of cards so the pattern continues where the strip repeats.
- Set effect to one of the Action Button effects, such as swap, to give the button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-gallery.json`

### Ticket (`hero-ticket`)

An event hero shaped like a ticket: headline and buttons on the main part, details as a description list on the stub, round notches at the tear line. The notches are a CSS mask, so the shadow follows them. The stub moves from below to the right on wide screens.

- The notches are a CSS mask, so the shadow follows them. Main part and stub have their own mask each.
- The stub sits below the main part on small screens and moves to the right from the lg breakpoint.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-ticket.json`

### Strips (`hero-strips`)

An eyebrow, a large headline, a description and two buttons on the left. On the right, picture strips stand side by side across the full width: the first is open, and pointing at or tabbing to another one widens it and shows its caption. Pure CSS.

- The strips open with CSS alone: pointing at or tabbing to one widens it and closes the first.
- On phones the strips stay in one row, so keep the captions short.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-strips.json`

### Trio (`hero-trio`)

A centered headline with two buttons over three pictures side by side. The middle one sits lower, or all three stand level, with round arches if you like. The pictures open one after the other on load.

- It shows three pictures; further entries are ignored.
- On phones the first picture takes the full width and the other two share a row.
- The headline is there at once, only the pictures open with an animation.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-trio.json`

### Floating (`hero-floating`)

A centered headline and buttons above a picture shaped like an arch, with up to four small cards that hang over its edges at a slight angle. The arch opens and the cards slide out once on load. Each card holds a value and a label.

- Up to four cards hang over the picture edges at fixed spots. Further cards are not shown.
- The cards move once on load and then stand still, so the block needs no pause button.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-floating.json`

### Reel (`hero-reel`)

A centered headline whose last word changes a few times and then stays, above a band of pictures on a concave arc that fans out as you scroll past. The word change runs once, so nothing loops.

- The words change once in a row and stop on the last one. Screen readers only hear the last word.
- slides sets how many pictures the band shows; slide(i) renders each one.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: fallback. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-reel.json`

## Technical

### Mockup (`hero-mockup`)

A centered hero above a large browser window that leans back at first, stands up on scroll and fades out at the bottom. It shows a list of releases from props, or your own screenshot from the media snippet.

- The browser frame fades out at the bottom through a mask, so the next section can start right under it.
- url sets the text in the address bar; the media snippet fills the browser window.
- The releases are decoration and hidden from screen readers. A tall screenshot in the media snippet is cut off at 44rem.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-mockup.json`

### Monitor (`hero-monitor`)

A centered hero above a desktop monitor. On its screen a Glide Menu switches between views: pointing at a row previews it, a click keeps it. Texts, views and the screen content are props.

- The screen follows the row you point at, not only the one you clicked, so hovering previews a view.
- Up to the lg breakpoint the screen grows with its content; from there it keeps a 2:1 shape.
- rows fills a view with short entries. Use the screen snippet for anything else.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-monitor.json`

### Contour (`hero-contour`)

The headline stands on a map of contour lines that follow the letters and rise under the pointer, with a short text and two buttons in one row below.

- The headline is real text in front of the lines.
- The lines rise once and then only move with the pointer. With reduced motion the finished map stands still.
- Lines take the primary color of your kit.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: enhance. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-contour.json`

### Grid (`hero-grid`)

A headline and two buttons beside a grid with one row per cause and one column per day. One row is set in the primary color, and a key figure sits below.

- rows holds one label and one value per column. highlight picks the row in your primary color, counted from 0.
- The tiles appear one after another with CSS only. The grid is decoration and hidden from screen readers; the key figure below is real text.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-grid.json`

### Blueprint (`hero-blueprint`)

A very large word on a drawing grid with a line at the top and the bottom of its letters, and a card with the headline and buttons that overlaps it.

- The word scales with the width of the page and its number of letters, so keep it short. Four to eight letters look best.
- The two lines sit exactly on the letters through text-box. Browsers without it place them by line height, which can be a little off.
- Only the lines move on load. The word, the headline and the buttons are visible from the start.
- Set effect to one of the Action Button effects, such as swap, to give the main button a hover effect.

JavaScript: none. Install: `npx shadcn-svelte@latest add https://tailuxkit.com/r/hero-blueprint.json`
